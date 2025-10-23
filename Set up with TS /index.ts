import app from "./src/app"
import _config from "./src/config/config"
const port = _config.PORT || 3000

app.listen(port , ()=> {
    console.log(`Server is running on port ${port}`)
})
