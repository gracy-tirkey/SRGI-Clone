export default function Carousel({img1, img2, img3, title1, title12, title13, title14, title2, title22, title23, title24, title3, title32, title33, title34}) {
    return (
        <div className='container-fluid text-center' style={{backgroundColor:"#F4F1DE"}}>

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
                <img src={img1} className="d-block w-100"/>
                <div className="carousel-caption d-none d-md-block">
                    <h5 className="fs-2">{title1}</h5>
                    <h6 className="fs-4" style={{backgroundColor:'#A3B18A', color:'#344E41'}}>{title12}</h6>
                    <p>{title13}</p>
                    <p>{title14}</p>
                </div>
                </div>

                <div className="carousel-item">
                <img src={img2} className="d-block w-100"/>
                <div className="carousel-caption d-none d-md-block">
                    <h5>{title2}</h5>
                    <h6 style={{backgroundColor:'#000', color:'#DAD7CD'}}>{title22}</h6>
                    <p>{title23}</p>
                    <p>{title24}</p>
                </div>
                </div>

                <div className="carousel-item">
                <img src={img3} className="d-block w-100"/>
                <div className="carousel-caption d-none d-md-block">
                    <h5>{title3}</h5>
                    <h6 style={{backgroundColor:'#000', color:'#DAD7CD'}}>{title32}</h6>
                    <p>{title33}</p>
                    <p>{title34}</p>
                </div>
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
