import dotenv from 'dotenv'

import app from './server/server.js'

dotenv.config(
    {
        path: './.env'
    }
)




app.listen(process.env.PORT, () => {
    console.log("Server is running on port ", process.env.PORT)
})
