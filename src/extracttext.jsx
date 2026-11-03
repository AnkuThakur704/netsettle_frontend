import {createWorker} from 'tesseract.js'

const extract = async(file)=>{
    let worker
    console.log("this is file passed to tesseract: ", file)
    try {
        worker = await createWorker("eng")
        const result = await worker.recognize(file)
        console.log("Extracted text :", result.data.text)
    } catch (error) {
        console.log("OCR failed cause: ",error.cause)
    } finally{
        if(worker) await worker.terminate()
    }
}

export default extract