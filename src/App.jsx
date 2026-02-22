import { useState } from 'react'
import { Contact } from './components/Contact.jsx'
import { Education } from './components/Education.jsx'
import { Work } from './components/Work.jsx'
import { person } from './data.jsx' // May not need this, just use var directly from state

function App() {
  const [count, setCount] = useState(0);
  // States for the contact input
  // const [name, setName]  = useState('');
  // const [email, setEmail] = useState('');
  // const [phone, setPhone] = useState('');
  const [formData, setFormData] = useState({name: '', email: '', phone: ''}); // passing Obj to useState we can group together
  const [eduData, setEduData] = useState({study: '', school: '', title: '', grad:''})

  const [isClicked, setIsClicked] = useState(false);



  // Contact submit button function
  function handleClick() {
    setIsClicked(true);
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

  return (
    <>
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
      <Work />
      <hr></hr>
      {/* Check if submit button was pressed if so display contact details */}
      {isClicked ? (
        <>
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
          <div>
            <h2>Work Experience</h2>
          </div>
        </>
      ) : (
        <div>
          Generating Live preview...
        </div>
      )}
    </>
  )
}

export default App


// Idea for next time: todo : Have the submit button send the user to a second page? with the html. Then 
// On the 2nd html page add a back and edit button?