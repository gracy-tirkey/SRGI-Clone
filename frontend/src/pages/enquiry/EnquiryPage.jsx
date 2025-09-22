export default function EnquiryPage() {
    return (
        <div className="container-fluid text-center pt-5" >
            <h1 style={{color:"#3A5A40"}}>Course Enquiry</h1>
            <p>Fill the following form and we will get back to you shortly.</p>
            <div className="row">
                <form className=" d-flex form-control offset-2 w-75">
                    <div className="col text-start mr-2 p-5">
                    <label htmlFor="name" className="fw-bolder p-2">Your name</label>
                    <input className="form-control mb-2" type="text" class="form-control" required/>
                    
                    <label htmlFor="gender" className="fw-bolder p-2">Gender</label>
                    <div class="form-check">
                        <input class="form-check-input" type="radio" name="gender" />
                        <label class="form-check-label" for="flexRadioDefault1">
                            Male
                        </label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="radio"name='gender' checked />
                        <label class="form-check-label" for="gender">
                            Female
                        </label>
                    </div>
                    
                    <label htmlFor="branch" className="fw-bolder p-2">Applying for</label>
                    <select className="form-control mb-2">
                        <option>BTech(Computer Science)</option>
                        <option>BTech(Computer Science-AI & ML)</option>
                        <option>BTech(Computer Science- Data Science)</option>
                        <option>BTech(Information Technology)</option>
                        <option>BTech(Mechanical)</option>
                        <option>BTech(Civil)</option>
                        <option>BTech(Electronics & Communication)</option>
                        <option>BTech(Electrical)</option>
                        <option>BTech(Agriculture)</option>
                        <option>BTech(Biotech)</option>
                        <option>MTech(Mechanical Engineering (prod.))</option>
                        <option>MTech(Computer Science & Engineering)</option>
                        <option> B.Voc(Automobile Engineering)</option>
                        <option> B.Voc(Software Development)</option>
                        <option> MBA</option>
                        <option> iMBA</option>
                    </select>

                    <button className="w-100 mt-3 p-2 text-light fs-5" style={{borderRadius:'40px', backgroundColor:'#3A5A40'}}>Send</button>
                </div>
                <div className="col text-start mr-2 p-5">
                    <label htmlFor="phone" className="fw-bolder p-2" >Your Phone</label>
                    <input className="form-control mb-2" type="text" class="form-control" required/>
                    
                    <label htmlFor="category" className="fw-bolder p-2">Category</label>
                    <select name="category" className="form-control mb-2">
                        <option>General</option>
                        <option>Minority</option>
                        <option>SC/ST</option>
                        <option>OBC</option>
                    </select>

                    <label htmlFor="medium" className="fw-bolder p-2">Medium (you came to know about SRIMT)</label>
                    <select name="medium" className="form-control mb-2">
                        <option>News Paper</option>
                        <option>College Faculty</option>
                        <option>College Student</option>
                        <option>Workshop</option>
                        <option>Social media</option>
                        <option>Search Engine</option>
                        <option>Other</option>
                    </select>
                </div>
                </form>
            </div>
        </div>
    )
}
