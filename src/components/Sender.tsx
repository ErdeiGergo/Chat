import { useState } from "react"
import { sendPostMessage } from "../services/messageService"

const Sender = () => {
    const [message, setMesssage] = useState("")

    const sendMessage = () => {
        if (message.length > 0)
            sendPostMessage("Geri", message)
    }

    return (
        <section className="sender">
            <input
                type="text"
                value={message}
                onChange={(e) => {setMesssage(e.target.value)}}
            />
            <button onClick={sendMessage}>🚀</button>
        </section>
    )
}

export default Sender