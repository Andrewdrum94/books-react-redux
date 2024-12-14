import { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { clearError } from '../../redux/slices/errorSlice';
import { selectErrorMessage } from '../../redux/slices/errorSlice';
import 'react-toastify/dist/ReactToastify.css';

function Error() {
  const error = useSelector(selectErrorMessage);
  const dispatch = useDispatch();
  useEffect(() => {
    if (error) {
      toast.warn(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  //position - положение на экране
  return <ToastContainer position="top-right" autoClose={2000} />;
}

//react-toastify - библиотека для отображения ошибок

export default Error;
