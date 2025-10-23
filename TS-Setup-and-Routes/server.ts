import app from "./src/app.ts";
import _config from "./src/config/config.ts";

const PORT = _config.port 

app.listen(PORT , ()=>{console.log(`Server is running on port ${PORT}`);})