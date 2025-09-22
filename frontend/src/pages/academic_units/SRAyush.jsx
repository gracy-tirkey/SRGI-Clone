export default function SRAyush() {
    return (
        <div className='row container-fluid p-3 mb-3' style={{backgroundColor: "#F4F1DE"}}>

            <div style={{minHeight:'450px', position:'relative'}}>
                <div className="card ">
                <img className="card-img-top " src='/images/ayush4.jpg' style={{objectFit:'cover',height:'400px'}} alt="Card image" />
                <div className="card-img-overlay text-small p-3 offset-2 w-75 " style={{color:'#DAD7CD', height:'60%',top:'25%', position:'absolute', backgroundColor:'rgba(52,78,65, 0.7)'}}>
                    <h4 className="card-title text-center pb-3" >SRM AYUSH INSTITUTE OF MEDICAL SCIENCES</h4>
                    <p className="card-text"></p>
                    <p className="card-text"></p>
                </div>
                </div>
            </div>

            <div className="col-3 pt-5" style={{position:'relative'}}>
                <img  src="/images/sr_ayush.png" alt="sr_ayush logo" style={{width: "70%"}} />
            </div>
            <div className="col-9 p-5 text-center">
                <h3 className='fs-3' style={{color:"#3A5A40"}}>About SRM Ayush</h3>
                    <img src="/images/book.png"/>
                <p style={{textAlign: "justify"}} className='mt-3 p-2 fs-6'> 
                    SRM Ayush Institute of Medical Sciences was started in 2019 to serve students with the best Ayurvedic care and the college offers courses D.Pharma & Nursing. Now the college has become synonymous with one of the Best Ayurvedic Medical Colleges in Utter Pradesh.
                </p>
                <p>
                    The following courses for the training and registration of Ayurvedic Pharmacists/Nurse is being introduced with a view to produce competent pharmacy assistants and nurse of a uniform standard for Ayurvedic Institutions and hospital. The candidates trained under this scheme shall be able to work as Pharmacists/Nurse and discharge other duties in the hospital, Ayurvedic Medical Store, dispensary or pharmacy.
                </p>
            </div>
        </div>
    )
}
