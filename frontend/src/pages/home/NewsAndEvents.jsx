export default function NewsAndEvents() {
    return (
        <div className="text-center p-3" style={{backgroundColor:"#F4F1DE"}}>
            <h1 style={{color:"#344E41"}}>News & Events</h1>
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
                <img src="/images/dandiya.jpg" className="d-block w-100"/>
                </div>
                <div className="carousel-item">
                <img src="/images/dandiya.jpg" className="d-block w-100"/>
                </div>
                <div className="carousel-item">
                <img src="/images/dandiya.jpg" className="d-block w-100"/>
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
            
            {/* News */}
            <div className="row">
                <div className="col"><img src="/images/agmp.jpg" className="" style={{width:'100%'}} /></div>
                <div className="col"><img src="/images/news_m.jpg" style={{width:'100%'}}/><img src="/images/news_ayodhya.jpg" style={{width:'100%'}}/></div>
                <div className="col"><img src="/images/news_gate_25.jpg" style={{width:'100%'}}/></div>
            </div>
        </div>
    )
}
