import "../style.css"

export function Contact({ formData, formInput,  handleClick }) {
    return(
        <div>
            <form className="formDetails">
                <div>
                    <label>Name : </label>
                    <input 
                        value={formData.name}
                        name="name" 
                        type="text" 
                        placeholder="John Doe"
                        onChange={formInput}
                    />
                </div>
                <div>
                    <label>Email : </label>
                    <input 
                        value={formData.email} 
                        name="email"
                        type="email" 
                        placeholder="example@email.com"
                        onChange={formInput}
                    />
                </div>
                <div>
                    <label>Phone : </label>
                    <input 
                        value={formData.phone} 
                        name="phone"
                        type="tel" 
                        placeholder="0123456789"
                        onChange={formInput}
                    />
                </div>
            </form>
            
            <div className="submitEdit">
                <div className="submitBtn">
                    <button 
                        onClick={handleClick}>
                        Submit
                    </button>
                </div>
                <div className="editBtn">
                    <button>Edit</button>
                </div>
            </div>
        </div>
        
        
    );
}