******INSUREDMINE ASSIGNMENT******

STEPS TO RUN
1. CLONE THE REPO
2. INSTALL DEPENDENCIES
3. CREATE .ENV
    PORT=8000
    MONGO_URL="mongodb://localhost:27017"

4. NPM RUN DEV IN TERMINAL


==================================================
1. cURL for csv/xlsx upload using POSTMAN
curl --location 'http://localhost:8000/api/upload' \
--form 'file=@"/path/to/file"'

2. cURL for search a username for policy details
curl --location --request GET 'http://localhost:8000/api/search/Lura_Lucca' \
--form 'file=@"/path/to/file"'

3. cURL for message scheduling
curl --location 'http://localhost:8000/api/message/send' \
--header 'Content-Type: application/json' \
--data '{
    "message":"Testing schedule",
    "day": "MonDay",
    "time": "18:40"
}'