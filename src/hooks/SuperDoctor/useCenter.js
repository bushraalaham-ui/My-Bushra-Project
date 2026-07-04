import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCenterInfo } from '../../redux/slices/centerSlice';
export function useCenterManager() {
    const dispatch = useDispatch();
    
    // سحب الفروع من الريدكس مع التأكد أنها مصفوفة
    const branches = useSelector((state) => state.center?.branches) || [];
    const loading = useSelector((state) => state.center?.loading) || false;

    const [currentIndex, setCurrentIndex] = useState(0);

    // حساب الفرع الحالي بناءً على الـ index
    const currentBranch = (branches && branches.length > 0) ? branches[currentIndex] : null;

    useEffect(() => {
        // نطلب البيانات فقط إذا لم تكن موجودة لمنع التكرار اللانهائي
        if (branches.length === 0) {
            dispatch(fetchCenterInfo());
        }
    }, [dispatch, branches.length]);

    return {
        branches,
        currentBranch,
        loading,
        currentIndex,
        setCurrentIndex,
        totalBranches: branches.length
    };
}