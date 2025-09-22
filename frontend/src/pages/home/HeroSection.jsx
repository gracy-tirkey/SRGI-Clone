export default function HeroSection() {
    return (
        <div className='container-fluid row text-light ' style={{backgroundColor: '#588157', height: '400px'}}>
            <marquee className='bg-light text-danger py-2' behavior="alternate" direction="right">International Conference on emerging trends in Engineering, Technology and Management (ICETETM-2025)</marquee>
            <div className="col-8 text-center d-flex flex-column justify-content-center">
                <h1>शिक्षा, संस्कार और <br /> रोजगार</h1>
            </div>
            <div className="col-4 ml-5 d-flex flex-column justify-content-center" style={{ backgroundColor:'rgba(52,78,65, 0.2)', height: '90%'}}>
                <ul type="none" >
                    <li className='border mb-1 p-2'><a href="#" style={{textDecoration: "none", color:"#fff"}}> SR Institute of Management & Technology </a></li>
                    <li className='border mb-1 p-2'><a href="#" style={{textDecoration: "none", color:"#fff"}}> SRM Business School</a></li>
                    <li className='border mb-1 p-2'><a href="#" style={{textDecoration: "none", color:"#fff"}}> SR Global School</a></li>
                    <li className='border mb-1 p-2'><a href="#" style={{textDecoration: "none", color:"#fff"}}> SR International School & Sports Academy</a></li>
                    <li className='border mb-1 p-2'><a href="#" style={{textDecoration: "none", color:"#fff"}}> SRM Ayush Institute of Medical Sciences</a></li>
                </ul>
            </div>
        </div>
    )
}
