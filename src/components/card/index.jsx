import moment from "moment"
import "moment/locale/tr"
import "./card.scss"
import { FaMapMarkerAlt as Mark } from "react-icons/fa"
import { FaCalendarAlt as Calendar } from "react-icons/fa"
import DeleteButton from "./delete-button"
import { Link } from "react-router-dom"
import { MdEdit } from "react-icons/md"

const Card = ({ job }) => {

  const interviewDate = new Date(job.interview_date).toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })

  const date =
    job.status === "Devam Ediyor"
      ? "Başvuru: " + moment(job.date).locale("tr").fromNow()
      : job.status === "Reddedildi"
        ? "Reddedildi: " + new Date(job.rejection_date).toLocaleDateString("tr-TR", { day: "2-digit", month: "short", })
        : interviewDate
  return (
    <div className="card">
      <div className="head">
        <div>
          <h1 className="letter">
            <span>{job.company[0]}</span>
          </h1>
        </div>
        <div>
          <div>
            <h2 className="role">{job.position}</h2>
            <h5 className="comp">{job.company}</h5>
          </div>
        </div>
        <div className="buttons">
          <Link to={`/job/${job.id}`} className="edit"> <MdEdit /></Link>

          <DeleteButton id={job.id} />
        </div>

      </div>

      <div className="line"></div>

      <div className="body">
        <p className="loc">
          <Mark className="icon" />
          {job.location}</p>
        <div className="bottom">
          <span className="date">
            <Calendar className="icon" />
            {date}</span>
          <span className="type">{job.type}</span>


        </div>
      </div>
    </div >
  )
}

export default Card




