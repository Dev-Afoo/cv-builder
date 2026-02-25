import '../style.css'

export function Work({expData, expInput}) {
    return(
        <div>
            <div className="workexpForm">
                <div id="expLabel"> 
                    <label>Name of Company : </label>
                    <input 
                        value={expData.companyName}
                        type="text" 
                        name="companyName"
                        onChange={expInput}   
                    />

                    <label>Years worked : </label>
                    <input 
                    value={expData.years}
                    type="number" 
                    max="99"
                    name="years"
                    onChange={expInput}
                    />
                </div>
                <textarea 
                    className="text-box"
                    value={expData.exp}
                    rows="10" 
                    cols="100" 
                    name="exp" 
                    onChange={expInput}
                    maxLength="800"
                    placeholder='Enter your work title and areas of responsibilities...'
                    >
                        
                </textarea>
            </div>
        </div>
    );
}