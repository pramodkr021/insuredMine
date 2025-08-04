import Policy from '../models/Policy.js'
import User from '../models/User.js'
import Agent from '../models/Agent.js'
import UserAccount from '../models/UserAccount.js'
import LOB from '../models/LOB.js'

export const searchPolicyByUsername = async (req, res) => {
    try {
        const { firstname } = req.query

        if (!firstname) {
            return res.status(400).json({
                success: false,
                message: 'firstname is required'
            })
        }

        const user = await User.findOne({
            firstName: firstname
        })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        const policies = await Policy.find({ user: user._id })
            .populate('user')
            .populate('agent')
            .populate('account')
            .populate('lob')

        if (!policies || policies.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No policies found for this user'
            })
        }

        const formattedPolicies = policies.map(policy => ({
            policyNumber: policy.policyNumber,
            policyType: policy.policyType,
            premiumAmount: policy.premiumAmount,
            policyStartDate: policy.policyStartDate,
            policyEndDate: policy.policyEndDate,
            policyMode: policy.policyMode,
            csr: policy.csr,
            producer: policy.producer,
            user: {
                firstName: policy.user.firstName,
                email: policy.user.email,
                phone: policy.user.phone,
                address: policy.user.address,
                city: policy.user.city,
                state: policy.user.state,
                zipCode: policy.user.zipCode,
                gender: policy.user.gender,
                userType: policy.user.userType
            },
            agent: policy.agent ? {
                agentName: policy.agent.agentName
            } : null,
            account: policy.account ? {
                accountName: policy.account.accountName,
                accountType: policy.account.accountType
            } : null,
            lob: policy.lob ? {
                categoryName: policy.lob.categoryName
            } : null
        }))

        res.status(200).json({
            success: true,
            message: 'Policy information retrieved successfully',
            policies: formattedPolicies
        })

    } catch (error) {
        console.error('Search policy error:', error)
        res.status(500).json({
            success: false,
            message: 'Error searching for policy information',
            error: error.message
        })
    }
}