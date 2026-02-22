import '../style.css'

export function Work() {
    return(
        <div>
            <form className="formDetails2">
                <div>
                    <div className="desc">
                        <label>Name of Company : </label>
                        <input type="text"></input>
                        <label>Years worked : </label>
                        <input type="number" max="99"></input>
                        <textarea rows="10" cols="100" name="description" maxLength="300">
                            Enter your work title and areas of responsibilities...
                        </textarea>
                    </div>
                </div>

            </form>
        </div>
    );
}