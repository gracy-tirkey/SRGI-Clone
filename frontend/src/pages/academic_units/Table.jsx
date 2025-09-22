export default function Table({dataList}) {
    return (
        <div className="mb-5">
            <table className="table text-start">
                <thead>
                    <tr className="fs-5">
                    <th scope="col"></th>
                    <th scope="col" >Courses</th>
                    <th scope="col">Top Recruiters</th>
                    <th scope="col">Total Intake</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        dataList.map((data,idx)=>(
                            <tr key={idx}>
                                <td scope="row">{idx+1}</td>
                                <td>{data.Course}</td>
                                <td>{data.Top_Recruiters}</td>
                                <td>{data.Total_Intake}</td>
                            </tr>
                        ))
                    }
                </tbody>
</table>
        </div>
    )
}
