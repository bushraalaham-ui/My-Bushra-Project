// import { createContext, useContext, useState } from "react";
// import { ConfirmDialog } from "./ConfirmDialog";

// const DialogContext = createContext();

// export function DialogProvider({ children }) {
//   const [dialog, setDialog] = useState({
//     open: false,
//     message: "",
//     onConfirm: null
//   });

//   const confirm = ({ message, onConfirm }) => {
//     setDialog({
//       open: true,
//       message,
//       onConfirm
//     });
//   };

//   const close = () => {
//     setDialog({ open: false, message: "", onConfirm: null });
//   };

//   return (
//     <DialogContext.Provider value={{ confirm }}>
//       {children}

//       {/* 🔥 Dialog مركزي */}
//       <ConfirmDialog
//         isOpen={dialog.open}
//         message={dialog.message}
//         onClose={close}
//         onConfirm={() => {
//           dialog.onConfirm?.();
//           close();
//         }}
//         confirmText="حذف"
//         type="danger"
//       />
//     </DialogContext.Provider>
//   );
// }

// export const useDialog = () => useContext(DialogContext);

import { createContext, useContext, useState } from "react";
import { Dialog } from "./ConfirmDialog";

const DialogContext = createContext();

export function DialogProvider({ children }) {
  const [dialog, setDialog] = useState({
    open: false,
    loading: false
  });

  const openDialog = (config) => {
    setDialog({
      open: true,
      loading: false,
      ...config
    });
  };

  const close = () => {
    setDialog({ open: false });
  };

  const handleConfirm = async () => {
    if (!dialog.onConfirm) return close();

    try {
      setDialog((prev) => ({ ...prev, loading: true }));
      await dialog.onConfirm();
      close();
    } catch (e) {
      setDialog((prev) => ({ ...prev, loading: false }));
    }
  };

  return (
    <DialogContext.Provider value={{ openDialog }}>
      {children}

      <Dialog
        isOpen={dialog.open}
        title={dialog.title}
        message={dialog.message}
        type={dialog.type}
        confirmText={dialog.confirmText}
        cancelText={dialog.cancelText}
        loading={dialog.loading}
        hideCancel={dialog.hideCancel}
        onClose={close}
        onConfirm={handleConfirm}
      />
    </DialogContext.Provider>
  );
}

export const useDialog = () => useContext(DialogContext);