export default function WelcomeSection() {
    return (
        <div className='row container-fluid p-5 mb-3' style={{backgroundColor: "#F4F1DE"}}>
            <div className="col-3" style={{position:'relative'}}>
                <img src="/images/cmsir2.jpg" alt="Chairmain Sir" style={{width: "70%"}} />
                <span className=' text-white fs-6 px-4 py-2' style={{ backgroundColor:'#000',opacity:'0.7',lineHeight:'1rem', position:'absolute',bottom:'0px',width:'300px', left:'2%'}} >
                    <p className='fw-bolder'>PAWAN SINGH CHAUHAN</p>
                    <p>Member of Legislative Council (MLC) - SITAPUR, LUCKNOW</p>
                    <p>CHAIRMAN - SRGI, LUCKNOW </p>
                </span>
            </div>
            <div className="col-9 p-5 text-center">
                <h3 style={{color:"#3A5A40"}}>WELCOME TO SR GROUP OF INSTITUTIONS</h3>
                <img src="/images/book.png"/>
                <p style={{textAlign: "justify"}} className='mt-5 p-2 fs-6'> 
                    <span><img src="/images/quote-1.png"/></span>
                    S R Group was started with the establishment of S R Institute of Management and Technology offering B.Tech programme with 4 branches and 240 seats in the year 2009 by the chairman, Shri Pawan Singh Chauhan under S R educational Trust and is dedicated to Late Subedar Singh and Late Raj Devi, who inspired their son. Subedar Raj Devi Educational Trust founded in the year 2008 is registered under the society registration act of 1860. In 2010 S R Group of Institutions came into existance with establishment of S R M Business School for MBA programme with 120 seats. New courses like IMBA (MAM), Bio-Tech, Agricultural Engineering etc. were introduced.The S R Group is spread across 60 acres of land.
                    <span><img src="/images/quote-2.png"/></span>
                </p>
            </div>
        </div>
    )
}
