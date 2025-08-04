import { parentPort, workerData } from 'worker_threads'
import XLSX from 'xlsx'
import csv from 'csv-parser'
import fs from 'fs'
import mongoose from 'mongoose'

// Import models
import Agent from '../models/Agent.js'
import User from '../models/User.js'
import UserAccount from '../models/UserAccount.js'
import LOB from '../models/LOB.js'
import Policy from '../models/Policy.js'

const clean = (val) => {
    if (!val || val === 'NA' || val.trim() === '') return undefined
    return val
}

const processFile = async (filePath) => {
    try {
        const fileExtension = filePath.split('.').pop().toLowerCase()
        let data = []

        if (fileExtension === 'xlsx') {
            const workbook = XLSX.readFile(filePath)
            const sheetName = workbook.SheetNames[0]
            const worksheet = workbook.Sheets[sheetName]
            data = XLSX.utils.sheet_to_json(worksheet)
        } else if (fileExtension === 'csv') {
            data = await new Promise((resolve, reject) => {
                const results = []
                fs.createReadStream(filePath)
                    .pipe(csv())
                    .on('data', (row) => results.push(row))
                    .on('end', () => resolve(results))
                    .on('error', reject)
            })
        }

        const results = await processData(data)
        
        parentPort.postMessage({
            success: true,
            message: 'File processed successfully',
            data: results
        })

    } catch (error) {
        parentPort.postMessage({
            success: false,
            message: 'Error processing file',
            error: error.message
        })
    }
}

const processData = async (data) => {
    const results = {
        agents: 0,
        users: 0,
        userAccounts: 0,
        lobs: 0,
        policies: 0,
        errors: []
    }

    for (const row of data) {
        try {
            // Agent
            let agentDoc = null
            const agentName = clean(row.agent)
            if (agentName) {
                agentDoc = await Agent.findOneAndUpdate(
                    { agentName },
                    { agentName },
                    { upsert: true, new: true }
                )
                results.agents++
            }

            //User
            let userDoc = null
            const userEmail = clean(row.email)
            if (userEmail) {
                userDoc = await User.findOneAndUpdate(
                    { email: userEmail },
                    {
                        firstName: clean(row.firstname),
                        email: userEmail,
                        phone: clean(row.phone),
                        address: clean(row.address),
                        dateOfBirth: clean(row.dob) ? new Date(row.dob) : null,
                        gender: clean(row.gender),
                        state: clean(row.state),
                        zipCode: clean(row.zip),
                        city: clean(row.city),
                        userType: clean(row.userType),
                        agent: agentDoc ? agentDoc._id : undefined
                    },
                    { upsert: true, new: true }
                )
                results.users++
            }

            //UserAccount
            let accountDoc = null
            const accountName = clean(row.account_name)
            if (accountName && userDoc) {
                accountDoc = await UserAccount.findOneAndUpdate(
                    { accountName },
                    {
                        accountName,
                        accountType: clean(row.account_type),
                        user: userDoc._id
                    },
                    { upsert: true, new: true }
                )
                results.userAccounts++
            }

            //LOB
            let lobDoc = null
            const categoryName = clean(row.category_name)
            if (categoryName) {
                lobDoc = await LOB.findOneAndUpdate(
                    { categoryName },
                    { categoryName },
                    { upsert: true, new: true }
                )
                results.lobs++
            }

            //Policy
            const policyNumber = clean(row.policy_number)
            if (policyNumber && userDoc) {
                await Policy.findOneAndUpdate(
                    { policyNumber },
                    {
                        policyNumber,
                        policyStartDate: clean(row.policy_start_date) ? new Date(row.policy_start_date) : null,
                        policyEndDate: clean(row.policy_end_date) ? new Date(row.policy_end_date) : null,
                        policyMode: clean(row.policy_mode) ? parseInt(row.policy_mode) : null,
                        premiumAmount: clean(row.premium_amount) ? parseFloat(row.premium_amount) : null,
                        policyType: clean(row.policy_type),
                        csr: clean(row.csr),
                        producer: clean(row.producer),
                        user: userDoc._id,
                        agent: agentDoc ? agentDoc._id : undefined,
                        account: accountDoc ? accountDoc._id : undefined,
                        lob: lobDoc ? lobDoc._id : undefined
                    },
                    { upsert: true, new: true }
                )
                results.policies++
            }

        } catch (error) {
            results.errors.push({ row, error: error.message })
        }
    }

    return results
}

const connectAndProcess = async () => {
    try {

        const mongoUrl = workerData.mongoUrl + "/" + workerData.dbName
        await mongoose.connect(mongoUrl)
        console.log('Worker connected to MongoDB')
        
        await processFile(workerData.filePath)
        
        await mongoose.disconnect()
        console.log('Worker disconnected from MongoDB')
        
    } catch (error) {
        parentPort.postMessage({
            success: false,
            message: 'Worker error',
            error: error.message
        })
    }
}

connectAndProcess()
