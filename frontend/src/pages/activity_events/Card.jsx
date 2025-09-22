export default function Card({title, imgUrl}) {
    return(
        <div className='card p-0 m-3 text-center text-light ' style={{borderRadius:'10px',width: "20rem",height:'10rem', position: "relative"}}>
            <img src={imgUrl} className='w-100 h-100' style={{borderRadius:'10px'}} alt='event-pic'/>
            <div className='card-body'>
                <h5 className='card-title mx-4' style={{position:'absolute', top:'20%'}}>{title}</h5>
                <a href='#' className='btn btn-danger w-50' style={{position: "absolute",left:'25%', top:'60%'}}>Download pics</a>
            </div>
        </div>
    )
}