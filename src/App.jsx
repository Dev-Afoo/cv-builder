import { useState } from 'react'
import { Contact } from './components/Contact.jsx'
import { Education } from './components/Education.jsx'
import { Work } from './components/Work.jsx'
import { Skills } from './components/Skills.jsx'



function App() {
  const [count, setCount] = useState(0);
  // States for the contact input
  // const [name, setName]  = useState('');
  // const [email, setEmail] = useState('');
  // const [phone, setPhone] = useState('');
  const [formData, setFormData] = useState({name: '', email: '', phone: ''}); // passing Obj to useState we can group together
  const [eduData, setEduData] = useState({study: '', school: '', title: '', grad:''});
  const [expData, setExpData] = useState({companyName: '', years: '', exp: ''});
  const [skillsData, setSkillsData] = useState({skills: ''});
  const [skillsArray, setSkillsArray] = useState([]);

  const [isClicked, setIsClicked] = useState(false);

  // Submit and Edit button functions
  // If submit is pressed, form is hidden and CV is displayed
  // Edit hides the CV display and brings the form again
  function handleClick() {
    setIsClicked(true);
  }
  function handleEdit() {
    setIsClicked(false);
  }

  // Controlled input for state change in Contact details
  function formInput(e) {
    setFormData({...formData, [e.target.name]: e.target.value});
    // Because our state was an Obj, we must pass a prev Copy of our Obj by using '...'
    // e.target.name is the 'name' attr the input tag was assigned
  }
  function eduInput(e) {
    setEduData({...eduData, [e.target.name]: e.target.value});
  }
  function expInput(e) {
    setExpData({...expData, [e.target.name]:  e.target.value});
  }
  function skillsInput(e) {
    setSkillsData({...skillsData, [e.target.name]: e.target.value})
  }

  // addSkills() adds a new skill the user has enter to a list 
  function addSkills() {
    setSkillsArray(prevSkills => [...prevSkills, {
      skills: skillsData.skills, 
      key: crypto.randomUUID()
    }]);
    alert(`${skillsData.skills} was added`);  
  }

  return (
    <>
    {/* If Submit was NOT clicked, then display our form for user input */}
    {!isClicked && 
      <div className="builder-box">
        <h1>CV Resume Builder</h1>
        <Contact 
          formData={formData}
          formInput={formInput}
          handleClick={handleClick}
        />
        <Education 
          eduData={eduData}
          eduInput={eduInput}
        
        />
        <Skills 
          skillsData={skillsData}
          skillsInput={skillsInput}
          addSkills={addSkills}
        />
        <Work
          expData={expData}
          expInput={expInput}

        />
    </div>
    }
    

    <div className="submitEdit">
      <div className="submitBtn">
        {!isClicked && 
          <button 
              onClick={handleClick}>
              Submit
          </button>
        }
      </div>
      {/* isClicked default set to false, only display when form has been submitted */}
      <div className="editBtn">
          { isClicked &&
            <button
              onClick={handleEdit}>
              Edit
            </button> 
          }
          
      </div>
    </div>
    
      <hr></hr>
      {/* Check if submit button was pressed if so display contact details */}
      {isClicked ? (
        <div className="resume-display">
          <div className="Contacts">
            <h1>{formData.name}</h1>
            <p>{formData.email}</p>
            <p>{formData.phone}</p>
          </div>
          <div className="Education">
            <h2>Education History</h2>
            <p><b>Highest Level of Education: </b> {eduData.study}</p>
            <p>{formData.name} has attained a {eduData.title} from {eduData.school} having finished their studies on {eduData.grad}</p>
          </div>

          <div className="Skills">
            {/* Loop through all skills of skillsArray and display them */}
            <ul>
              {skillsArray.map((x) => (
                <li key={x.key}>{x.skills}</li>
              ))}
            </ul>
            {console.log(skillsArray)}
          </div>

          <div className="Experience">
            <h2>Work Experience</h2>
            <p>{expData.companyName} : {expData.years} years</p>
            <p>{expData.exp}</p>
          </div>
        </div>
      ) : (
        <div>
          Generating Live preview...
        </div>
      )}
    </>
  )
}

export default App


// Use a loop to display the array of formData, eduData, expData
// Array should only be displayed once submit was pressed