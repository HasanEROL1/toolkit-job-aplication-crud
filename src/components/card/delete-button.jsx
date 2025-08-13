import { FaTrashAlt } from "react-icons/fa"
import { toast } from "react-toastify";
import api from "../../utils/api";
import { useDispatch } from 'react-redux';
import { deleteJob } from "../../redux/slices/jobSlice";


const DeleteButton = ({ id }) => {
    const dispatch = useDispatch()
    // butona tıklandığında çağrılacak fonksiyon
    const handleDelete = () => {
        if (!confirm("Bu öğeyi silmek istediğinize emin misiniz?")) return;
        // Silme işlemini gerçekleştir

        api
            .delete(`/jobs/${id}`)
            .then(() => {
                // Başarılı ise reducer'a bildirim gönder
                dispatch(deleteJob(id));
                // Kullanıcıya bildirim mesajı göster
                toast.success("Başvuru başarıyla silindi");
            })
            .catch((err) => {
                // Hata mesajı göster
                toast.error("Başvuru silinirken bir hata oluştu");
            });
    }

    return (
        <button className="delete" onClick={handleDelete}>
            <FaTrashAlt />

        </button>
    )
}

export default DeleteButton 
