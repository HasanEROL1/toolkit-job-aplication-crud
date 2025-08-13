import { statusOptions, typeOptions } from "../../utils/constants"
import Input from "./input"
import "./form.scss"
import { useEffect, useState } from "react"
import api from '../../utils/api';
import { useDispatch } from "react-redux";
import { createJob, deleteJob, updateJob } from "../../redux/slices/jobSlice";
import { useNavigate, useParams } from "react-router-dom";
import { getJob } from "../../utils/service";

const Form = () => {
    // sadece status değerini state de tutuyoruz çünkü seçilen statuse göre formun görünümü değişecek
    const [editItem, setEditItem] = useState(null)
    const [status, setStatus] = useState(editItem?.status || "Mülakat")
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { mode } = useParams()
    const [formData, setFormData] = useState({});



    useEffect(() => {
        // güncelleme modundaysa güncellenecek elemanın bilgilerini al
        if (mode && mode !== "create") {
            getJob(mode).then((data) => {
                setEditItem(data);
                setStatus(data.status);
                const dateKey = data.status === "Mülakat" ? "interview_date" :
                    data.status === "Reddedildi" ? "rejection_date" : "date";
                setFormData({
                    position: data.position || "",
                    company: data.company || "",
                    location: data.location || "",
                    status: data.status || "Mülakat",
                    type: data.type || "",
                    [dateKey]: data[dateKey] || ""
                });
            });
        }
    }, [mode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // form gönderilince
    const handleSubmit = (e) => {
        // sayfa yenilenmesini engelle
        e.preventDefault()

        // form verilerini al nesneye çevir
        const formdata = new FormData(e.target)
        const jobData = Object.fromEntries(formdata.entries())
        // console.log(jobData)
        // console.log(status)

        // api a istek at
        if (!editItem?.id) {


            api
                .post("/jobs", jobData)
                .then((res) => {
                    // resucer' a yeni başvuru oluşturulduğunu bildir

                    dispatch(createJob(res.data))
                    // kullanıcıyı başvurular sayfasına yönlendir
                    navigate("/")
                    //bildirim mesajı göster

                    toast.success("Başvuru başarıyla oluşturuldu");
                })
                .catch((err) => {
                    // hata mesajı göster
                    toast.error("Başvuru oluşturulurken bir hata oluştu");
                });
        } else api
            .patch(`/jobs/${editItem.id}`, jobData)
            .then((res) => {
                // reducer'a yeni başvuru oluşturma haberi ver
                dispatch(updateJob(res.data));

                // kullanıcıyı başvurlar sayfasını yönlendir
                navigate("/");

                // bildirm ver
                toast.success("Güncelleme başarılı");
            })
            .catch((err) => {
                // bildirim ver
                toast.error("Güncelleme başarısız");
            });
    }
    // date alanın name değeri
    const dateName =
        editItem?.status === "Mülakat"
            ? "interview_date"
            : status === "Reddedildi"
                ? "rejection_date"
                : "date";

    const rawDate = editItem?.[dateName];

    // input tipini belirle
    const dateInputType = status === "Mülakat" ? "datetime-local" : "date";

    // input değerini tipine göre formatla
    const dateValue = rawDate
        ? new Date(rawDate).toISOString().slice(0, dateInputType === "datetime-local" ? 16 : 10)
        : "";





    return (
        <div className='create-page'>
            <section>
                <h2>{editItem ? "Başvuruyu Güncelle" : "Yeni Başvuru Oluştur"}</h2>
                <form onSubmit={handleSubmit}>
                    <Input label="Pozisyon: " name="position" value={formData.position || ""}
                        handleChange={handleChange}
                    />
                    <Input label="Şirket: " name="company" value={formData.company || ""}
                        handleChange={handleChange}
                    />
                    <Input label="Lokasyon: " name="location" value={formData.location || ""} />
                    <Input label="Durum" name="status" options={statusOptions} value={status} handleChange={(e) => setStatus(e.target.value)} />
                    <Input label="Tür: " name="type"
                        options={typeOptions}
                        value={formData.type || ""}
                        handleChange={handleChange} />
                    <Input key={status}
                        label={status === "Mülakat" ? "Mülakat Tarihi" : status === "Reddedildi" ? "Reddedilme Tarihi" : "Başvuru Tarihi: "}
                        name={
                            status === "Mülakat"
                                ? "interview_date"
                                : status === "Reddedildi"
                                    ? "rejection_date"
                                    : "date"
                        }
                        type={status === "Mülakat" ? "datetime-local" : "date"}
                        value={formData[
                            status === "Mülakat" ? "interview_date" : status === "Reddedildi" ? "rejection_date" : "date"
                        ] || ""}
                        handleChange={handleChange}
                    />

                    <div className="btn-wrapper">
                        <button disabled={mode && mode !== "create" && !editItem}>
                            {editItem ? "Kaydet" : "Oluştur"}
                        </button>

                    </div>

                </form></section>
        </div>
    )
}

export default Form