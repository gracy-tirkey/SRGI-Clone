export default function History() {
    return (
        <div className="container-fluid bg-dark text-light p-3">
            <h2 >LEGACY</h2>
            <h2 className="mx-3 px-4">OF ACADEMIC</h2>
            <h2 className="mx-5 px-5">EXCELLENCE</h2>
            <div className="row text-center mt-4 border-top border-bottom pt-3">
                <div className="col-8">
                    <h3>State Ranking </h3>
                    <p>S R Institute of Management and Technology, ST Lucknow was ranked 1 in Uttar Pradesh by Dr. Abdul Kalam Technical University, Lucknow in 2017.</p>
                </div>
                <div className="col-4 ">
                    <h3>14500+ STUDENTS</h3>
                    <h3>10000+ ALUMINI</h3>
                </div>
            </div>
            <div className="row text-center mt-4">
                <Structure
                    year="2009"
                    instituteName="SR INSTITUTE OF MANAGEMENT & TECHNOLOGY"
                    imgURL="/images/srimt1.png"
                    num1='3000+ students'
                    num2='5000+ alumini'
                    idx='0'
                />
                <Structure
                    year="2010"
                    instituteName="SRM BUSINESS SCHOOL"
                    imgURL="/images/srmbs.png"
                    num1='1000+ students'
                    num2='2000+ alumini'
                    idx='1'
                />
                <Structure
                    year="2015"
                    instituteName="SR Global School"
                    imgURL="/images/srgs.png"
                    num1='10000+ students'
                    num2='3000+ alumini'
                    idx='0'
                />
                <Structure
                    year="2019"
                    instituteName="SRM Ayush Instutute of Medical Science"
                    imgURL="/images/sr_ayush.png"
                    num1='500+ students'
                    num2='200+ alumini'
                    idx='1'
                />
                <Structure
                    year="2021"
                    instituteName="SR International School & Sports Academy"
                    imgURL="/images/srisa.png"
                    num1='500+ students'
                    num2='200+ alumini'
                    idx='0'
                />
            </div>
        </div>
    )
}

function Structure({year, instituteName, imgURL, num1, num2}) {
    return(
        <div className="col p-3 pb-3">
            <h3>{year}</h3>
            <p style={{height:'30px'}}>{instituteName}</p>
            <div className="row pb-3" style={{height:'150px'}}>
                <div className="col " style={{borderBottom:'4px solid white', borderRight:'2px solid white'}}></div>
                <div className="col " style={{borderBottom:'4px solid #588157', borderLeft:'2px solid white'}}></div>
            </div>
            <img src={imgURL} style={{height:"100px"}} />
            <p>{num1}</p>
            <p>{num2}</p>
        </div>
    )
}
