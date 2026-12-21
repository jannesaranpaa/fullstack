import "./Notification.css";

export const Notification = ({ type, text, clear }) => {
    return (
        <div className={`Notification ${type}`}>
            <p>{text}</p>
            <div>
                <button onClick={() => clear()}>x</button>
            </div>
        </div>
    )
}
