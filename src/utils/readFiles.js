import fs from "node:fs/promises";
const readPublicKey = async () => {
    try {
        const fileData = await fs.readFile("./src/keys/public.pem", "utf8");
        // console.log("This is data of private file\n", fileData, "\n",);
        return fileData;
    } catch (error) {
        // console.error(`error message: \n ${error.message}\n error is:\n ${error}\n`);
    }
}
const readPrivateKey = async () => {
    try {
        const fileData = await fs.readFile("./src/keys/public.pem", "utf8");
        console.log("This is data of public file\n", fileData, "\n",);
        return fileData;
    } catch (error) {
        console.error(`error message: \n ${error.message}\n error is:\n ${error}\n`);
    }
}
export {
    readPublicKey,
    readPrivateKey
}