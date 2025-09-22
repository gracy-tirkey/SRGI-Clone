export default function ChairmansMessage() {
    return (
        <div className='row container-fluid p-5 mb-3' style={{backgroundColor: "#F4F1DE", position:'relative'}}>
            <div className="col-3">
                <img src="/images/cmsir2.jpg" alt="Chairmain Sir" style={{width: "70%"}} />
                <span className=' text-white fs-6 px-4 py-2' style={{ backgroundColor:'#000',opacity:'0.7',lineHeight:'1rem', position:'absolute',bottom:'10%',width:'300px', left:'2%'}} >
                    <p className='fw-bolder'>PAWAN SINGH CHAUHAN</p>
                    <p>Member of Legislative Council (MLC) - SITAPUR, LUCKNOW</p>
                    <p>CHAIRMAN - SRGI, LUCKNOW </p>
                </span>
            </div>
            <div className="col-9 text-center">
                <h1 style={{color:"#3A5A40"}}>Chairman's Message</h1>
                <img src="/images/book.png"/>
                <p style={{textAlign: "justify"}} className='mt-5 p-2 fs-6'> 
                    <span><img src="/images/quote-1.png"/></span>
                        We strive to advance professional education with new perspectives to achieve perfection in all spheres.We provide a pleasant & intellectually stimulating environment. The main reason for our tremendous performance is the faculty, which makes SR Group stand out from the rest of Engineering & Management colleges and Institutes. We provide exposure to latest and advanced techniques and systems.
                        <br /><br />I wish to assure all concerned that every effort will be spread to bring SR Group on the word map among he top Technical & Management Education Institutions.
                        <br /><br />I am very thankfull to all my colleagues who are striving hard to establish SR Group as one of the leading Engineering & Management Institions. Our vision to get global recognition in the field of education. 
                    <span><img src="/images/quote-2.png"/></span>
                </p>
                <p className="text-danger pb-3">घर-घर पहुचाना है शिक्षा, संस्कार और रोजगार </p>
            </div>
        </div>
    )
}
