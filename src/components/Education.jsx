import '../style.css'

export function Education({eduData, eduInput}) {
    return(
        <div>
            <form className="formDetails">
                <div>
                    <label>Highest Level of Study : </label>
                    <select 
                        value={eduData.study}
                        name="study"
                        onChange={eduInput}
                        >
                          {/*Select tags can take props for value, then use value='string' for options*/ }
                        <option value="highschool">highschool</option>
                        <option value="technical college">technical college</option>
                        <option value="diploma">diploma</option>
                        <option value="university">university</option>
                        <option value="post-grad">post-grad</option>
                    </select>

                </div>

                <div>
                    <label>Institution Name : </label>
                    <input 
                    value={eduData.school}
                    name="school" 
                    placeholder="Harvard University"
                    onChange={eduInput}
                    />
                </div>

                <div>
                    <label>Title attained : </label>
                    <input 
                    value={eduData.title}
                    name="title" 
                    placeholder="Bachelor's Degree in Law"
                    onChange={eduInput}
                    />
                </div>
                <div>
                    <label>Graduated : </label>
                    <input 
                    value={eduData.grad}
                    name="grad"
                    type="date"
                    onChange={eduInput}
                    />
                </div>

            </form>
        </div>
    );
}