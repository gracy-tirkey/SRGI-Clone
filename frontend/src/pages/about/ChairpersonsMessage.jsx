import React from 'react'

export default function ChairpersonsMessage() {
    return (
        <div className='row container-fluid p-5 mb-3' style={{backgroundColor: "#F4F1DE"}}>
                <div className="col-3">
                    <img src="/images/cp.png" style={{width: "70%", marginTop:'100px'}} />
                </div>
                <div className="col-9 text-center">
                    <h1 style={{color:"#3A5A40"}}>Chairpersons's Message</h1>
                    <img src="/images/book.png" />
                    <p style={{textAlign: "justify"}} className='mt-5 p-2 fs-6'> 
                        <span><img src="/images/quote-1.png"/></span>
                        I strongly encourage all the prospective students to visit our campus, meet with the HODs, TPO team, admission team and student section officials to find out more about the academic programs. 
                        <span><img src="/images/quote-2.png"/></span>
                    </p>
                    <p style={{textAlign: "justify"}} className=' p-2 fs-6' >
                        At SRGI, we open minds to “connect the dots”, see the big picture and make new sense of life. We create the campus environment where students are:
                        <ul>
                            <li>Exposed to exciting campus events that build social skills.</li>
                            <li>Challenged by industry projects that open their eyes to the complexities of the real world.</li>
                            <li>Stimulated with personal freedom to build their confidence with different skills to add value and meaning to their lives.</li>
                        </ul>
                    </p>
                    <p className='pb-3 text-danger'>घर-घर पहुचाना है शिक्षा, संस्कार और रोजगार </p>
                </div>
            </div>
    )
}
