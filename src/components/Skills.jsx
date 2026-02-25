import "../style.css"


export function Skills ({skillsData, skillsInput, addSkills}) {
    return(
        <div className="formDetails">
            <h2> Technical Skills </h2>
            <input
                value={skillsData.skills}
                name="skills"
                type="text"
                onChange={skillsInput}
            />
            <button
                onClick={addSkills}
            >
                Add
            </button>
        </div>
    );
}