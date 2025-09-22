export default function Cards() {
    return (
        <div className="container-fluid row " >
        <Card
            heading="SR INSTITUTE OF MGMT. & TECHNOLOGY"
            imgURL="/images/srimt1.png"
            description="B.Tech | M.Tech | B.Voc"
        />
        <Card
            heading="SRM BUSINESS SCHOOL"
            imgURL="images/srmbs.png"
            description="MBA | IMBA | B.Voc"
        />
        <Card
            heading="SR GLOBAL SCHOOL"
            imgURL="images/srgs.png"
            description="Affiliated to CBSE "
        />
        <Card
            heading="SR INTERNATIONAL SCHOOL & SPORTS ACADEMY"
            imgURL="images/srisa.png"
            description="CISCE New Delhi"
        />
        <Card
            heading="SRM AYUSH INSTITUTE OF MEDICAL SCIENCES"
            imgURL="images/sr_ayush.png"
            description="D.Pharma | Nursing"
        />
        </div>
    );
}

function Card({ heading, imgURL, description }) {
    return (
        <div className="col text-center p-2 m-2 border rounded" style={{backgroundColor: "#F4F1DE" , boxShadow:'0,4px,8px,rgba(0,0,0,1)'}}>
        <h6 className="fs-6 fw-bold "style={{color:"#3A5A40", height:"15%" }}>{heading}</h6>
        <img src={imgURL} style={{height:"100px"}}/>
        <p>{ description }</p>
        <button  className="px-2 py-1 text-light" style={{backgroundColor:"#3A5A40", border:"none", borderRadius:"5px"  }}>Visit our website</button>
        </div>
    );
}
