import React from 'react'

export default function ViceChairmansMessage() {
    return (
        <div className='row container-fluid p-5 mb-3' style={{backgroundColor: "#F4F1DE"}}>
            <div className="col-3">
                <img  src="/images/piyush.png" alt='piyush sir' style={{width: "100%", marginBottom:''}} />
            </div>
            <div className="col-9 text-center">
                <h1 style={{color:"#3A5A40"}}>Vice-chairmans's Message</h1>
                <img src="/images/book.png"/>
                <p style={{textAlign: "justify"}} className=' p-2 fs-6' >
                    I hope, you will, discover the exhilaration of the intellectual life and a chance – to contribute to the thought- whose measure will move our descendants many years from now. I wish you all the best in your future endeavours.                        <ul>
                        <li>We envision a time when youth from different regions are engaged in all sectors of technology and management where issues affecting young people are debated and decisions make.</li>
                        <li>We create a network of youth empowered with skills and knowledge, to be able to contribute to healthy economy and growth of the society and nation.</li>
                        <li>We are moulding young minds to be active in global events where their opinions can be listened to and respected.</li>
                        <li>We are committed to create a vibrant and stimulating environment to live and learn.</li>
                    </ul>
                </p>
                <p className='pb-3 text-danger'>घर-घर पहुचाना है शिक्षा, संस्कार और रोजगार </p>
            </div>
        </div>
    )
}
