import { useSelector } from "react-redux"
import Loader from "../../components"
import Error from "../../components/"
import Card from "../../components/card"
import "./home.scss"
const Home = () => {
    const { jobs, isLoading, error } = useSelector((store) => store.jobReducer)
    // Dizi içindeki verileri status değerleiyle gruplandırıp yrni dizi oluşturma
    const grouped = jobs.reduce((grouped, job) => {
        // Eğer status değeri gruplandırılmış dizide yoksa, yeni bir dizi oluştur
        if (!grouped[job.status]) {
            grouped[job.status] = [];
        }

        // Status değerine göre gruplandırılmış diziye job ekle
        grouped[job.status].push(job);
        return grouped;
    }, {})
    console.log(grouped);

    return (
        <div className="home-page">{isLoading ? (<Loader />)
            : error ? (<Error info={error} />)
                : (<div className="layout">
                    {Object.keys(grouped).map((status) => (
                        <div key={status} className="group">
                            <h1 className="title">{status} ({grouped[status].length})</h1>
                            <div className="list">
                                {grouped[status].map((job) => (
                                    <Card key={job.id} job={job} />
                                ))}
                            </div>
                        </div>
                    ))}

                </div>
                )}
        </div>
    )
}


export default Home