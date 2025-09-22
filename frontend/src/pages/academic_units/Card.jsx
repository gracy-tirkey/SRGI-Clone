export default function Card({img, title, description, number}) {
    return (
        <div className="col-6 " style={{minHeight:'450px', position:'relative'}}>
            <div className="card ">
            <img className="card-img-top " src={img} style={{objectFit:'cover',height:'400px'}} alt="Card image" />
            <div className="card-img-overlay text-small p-3 offset-1 w-75 " style={{color:'#DAD7CD', height:'60%',top:'25%', position:'absolute', backgroundColor:'rgba(52,78,65, 0.7)'}}>
                <h4 className="card-title text-center pb-3" >{title}</h4>
                <p className="card-text">{description}</p>
                <p className="card-text">For more info, call: {number}</p>
            </div>
            </div>
        </div>
    )
}
