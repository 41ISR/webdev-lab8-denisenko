
const Input = (props) => {
    return (
        <div className="form-group">
            {props.label && <label htmlFor="" className="form-label">{props.label}</label>}
            <input type="text" className="form-input" {...props}/>
        </div>
    )
}

export default Input
