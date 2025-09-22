import Maps from "../home/Maps";

export default function ContactPage() {
    return (
        <div className="row p-3 mt-1" style={{ backgroundColor:'#DAD7CD'}}>
            <div className="col-4 p-3 mr-4" >
                <h2 className="text-center mb-3" style={{color:"#3A5A40"}}>Contact Us</h2>
                <p><i className="fa fa-phone"></i>&nbsp;&nbsp;&nbsp;9793000005,6,7</p>
                <p><i className="fa fa-envelope"></i>&nbsp;&nbsp;&nbsp;srgi485@gmail.com</p>
                <p>NH-24, Sitapur Road, Bakshi ka Talab, Lucknow-226201</p>
                <p><i className='fa fa-facebook mx-1 p-2 text-danger' style={{backgroundColor: "#fff", borderRadius:"50%"}}></i>
                <i className='fa fa-instagram mx-1 p-2 text-danger' style={{backgroundColor: "#fff", borderRadius:"50%"}}></i>
                <i className='fa-brands fa-x-twitter mx-1 text-danger' style={{backgroundColor: "#fff", borderRadius:"50%"}}></i>
                <i className='fa fa-linkedin mx-1 text-danger' style={{backgroundColor: "#fff", borderRadius:"50%"}}></i></p>
            </div>
            <div className="col-8">
                <Maps/>
            </div>
        </div>
    )
}
