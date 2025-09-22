import React from 'react'

export default function Placement() {
    return (
        <div className='container-fluid text-center p-3' style={{backgroundColor:"#F4F1DE"}}>
            <h1 style={{color:"#344E41"}}>Placement in SRGI</h1>
            <img src="/images/book.png" />

            {/* Carousel  */}
            <div className="carousel slide mt-3" data-bs-ride="carousel">
            {/* <!-- Indicators/dots --> */}
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
                <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
                <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>
            </div>

            {/* <!-- The slideshow/carousel --> */}
            <div className="carousel-inner">
                <div className="carousel-item active">
                <img src="/images/nplaced1.jpg" className="d-block w-100"/>
                </div>
                <div className="carousel-item">
                <img src="/images/nplaced2.jpg" className="d-block w-100"/>
                </div>
                <div className="carousel-item">
                <img src="/images/nplaced1.jpg" className="d-block w-100"/>
                </div>
            </div>

            {/* Left and right controls/icons  */}
            <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
                <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
                <span className="carousel-control-next-icon"></span>
            </button>
            </div>

            </div>
    )
}
