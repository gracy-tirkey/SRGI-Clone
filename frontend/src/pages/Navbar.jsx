import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <>
        <nav className="navbar border-bottom border-2 py-3 navbar-expand-sm container-fluid row" style={{backgroundColor: "#F4F1DE"}}>
            <div className="row">
                <div className="col-3 ">
                    <img src="/images/sr_logo.png" alt="sr_logo" style={{width: "200px"}} />
                </div>
                <div className="col-7 d-flex justify-content-end">
                    <div className="row">
                        <div className=" text-end">
                            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                    <li className="nav-item">
                                        <Link className="nav-link active" to="/">Home</Link>
                                    </li>
                                    <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        About us
                                    </a>
                                    <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                                        <li><Link className="dropdown-item" to="/about">About SRGI </Link></li>
                                        <li><Link className="dropdown-item" to="/about/chairmans-message">Chairman's message</Link></li>
                                        <li><Link className="dropdown-item" to="/about/vice-chairmans-message"> Vice-chairman's message</Link></li>
                                        <li><Link className="dropdown-item" to="/about/chairpersons-message"> Chairperson's message</Link></li>
                                        <li><Link className="dropdown-item" to="/about/vice-chairpersons-message"> Vice-chairperson's message</Link></li>
                                    </ul>
                                    </li>

                                    <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Academic Units
                                    </a>
                                    <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                                        <li><Link className="dropdown-item" to='/academic-units/srimt'>SR Institute of Management & Technology </Link></li>
                                        <li><Link className="dropdown-item" to='/academic-units/srmbs'>SRM Business School</Link></li>
                                        <li><Link className="dropdown-item" to='/academic-units/srgs'> SR Global School</Link></li>
                                        <li><Link className="dropdown-item" to='/academic-units/srisa'> SR International School & Sports Academy</Link></li>
                                        <li><Link className="dropdown-item" to='/academic-units/srm-ayush'> SRM Ayush Institute of Medical Sciences</Link></li>
                                    </ul>
                                    </li>

                                    <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Activity & Events
                                    </a>
                                    <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                                        <li><Link className="dropdown-item" to="/activities-events/samanvaya">Samanvaya(Farewell)-SRIMT</Link></li>
                                        <li><Link className="dropdown-item" to="/activities-events/sangam">Sangam(Alumni Meet)-SRIMT</Link></li>
                                        <li><Link className="dropdown-item" to="/activities-events/sr-memorial-award">SR Memorial Award 2024-25</Link></li>
                                    </ul>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to='/faqs'>FAQs</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/enquiry">Enquiry</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to='/contact'>Contact</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
        </>
    )
}
            