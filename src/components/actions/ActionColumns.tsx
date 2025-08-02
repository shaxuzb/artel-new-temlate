import React from "react";
import { Dropdown, Button, Modal } from "antd";
import { MdEdit, MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import type { MenuProps } from "antd";
import useAxios from "@/hooks/useAxios";
import useNotification from "@/hooks/useNotification";
import { AxiosError } from "axios";
import { FaCheckDouble, FaEllipsisVertical } from "react-icons/fa6";

interface Props {
  record: { id: number | string; statusId?: number };
  permissions: string[];
  refetch: () => void;
  permissionsCode?: {
    editCode?: string;
    deleteCode?: string;
    acceptIncashCode?: string;
  };
  deletePath: string;
  customActions?: {
    setOpenModal?: React.Dispatch<React.SetStateAction<boolean>>;
    setData?: React.Dispatch<React.SetStateAction<any>>;
    // path?: string;
    label: string;
    permissionCode?: string;
    icon: React.ReactNode;
  }[];
  editModal?: {
    isModal?: boolean;
    setOpenEditModal?: React.Dispatch<React.SetStateAction<boolean>>;
    setEditData?: React.Dispatch<React.SetStateAction<any>>;
  };
}

const ActionColumn: React.FC<Props> = ({
  record,
  permissions,
  refetch,
  permissionsCode,
  deletePath,
  editModal = {
    isModal: false,
  },
  customActions = [],
}) => {
  const navigate = useNavigate();
  const actions: MenuProps["items"] = [];
  const axiosPrivate = useAxios();
  const sendNotification = useNotification();
  const handleDelete = async (id: number | string) => {
    try {
      const response = await axiosPrivate.delete(`/${deletePath}/delete/${id}`);
      if (response) {
        sendNotification({
          msg: `Mahsulot ${id} muvofoqiyatli o'chirildi`,
          variant: "success",
        });
        refetch();
      }
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        sendNotification({
          msg: err.response?.data?.detail || err.message,
          variant: "error",
        });
      } else if (err instanceof Error) {
        sendNotification({
          msg: err.message,
          variant: "error",
        });
      } else {
        sendNotification({
          msg: "Unknown error occurred",
          variant: "error",
        });
      }
    }
  };
  const handleAccept = async (id: number | string, code: string) => {
    try {
      const response =
        code === "accept"
          ? await axiosPrivate.post(`/${deletePath}/send`, {
              id: id,
            })
          : await axiosPrivate.post(`/${deletePath}/receive`, {
              id: id,
            });
      if (response) {
        sendNotification({
          msg: `Inkasatsiya ${id} muvofoqiyatli ${
            code === "accept" ? "jo'natildi" : "qabul qilindi"
          }`,
          variant: "success",
        });
        refetch();
      }
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        sendNotification({
          msg: err.response?.data?.detail || err.message,
          variant: "error",
        });
      } else if (err instanceof Error) {
        sendNotification({
          msg: err.message,
          variant: "error",
        });
      } else {
        sendNotification({
          msg: "Unknown error occurred",
          variant: "error",
        });
      }
    }
  };

  if (permissions.includes(permissionsCode?.acceptIncashCode || "")) {
    actions.push({
      key: "acceptIncash",
      label: record.statusId === 1 ? "Jo'natish" : "Qabul qilish",
      icon: <FaCheckDouble />,
      onClick: () => {
        Modal.confirm({
          title: "Siz ushbu elementni o'chirishni xohlaysizmi?",
          content: "Bu amalni qaytarib bo'lmaydi!",
          okText: record.statusId === 1 ? "Jo'natish" : "Qabul qilish",
          okButtonProps: {
            type: "primary",
          },
          cancelText: "Bekor qilish",
          onOk: () =>
            handleAccept(
              record.id,
              record.statusId === 1 ? "accept" : "cancel"
            ),
        });
      },
    });
  }

  if (permissions.includes(permissionsCode?.editCode || "")) {
    actions.push({
      key: "edit",
      label: "O'zgartirish",
      icon: <MdEdit />,
      onClick: () => {
        if (!editModal.isModal) return navigate(`edit/${record.id}`);
        editModal.setOpenEditModal?.(true);
        editModal.setEditData?.(record);
      },
    });
  }

  if (permissions.includes(permissionsCode?.deleteCode || "")) {
    actions.push({
      key: "delete",
      label: "O'chirish",
      icon: <MdDelete />,
      danger: true,
      onClick: () => {
        Modal.confirm({
          title: "Siz ushbu elementni o'chirishni xohlaysizmi?",
          content: "Bu amalni qaytarib bo'lmaydi!",
          okText: "O'chirish",
          okButtonProps: {
            type: "primary",
            danger: true,
          },
          cancelText: "Bekor qilish",
          onOk: () => handleDelete(record.id),
        });
      },
    });
  }
  if (customActions.length > 0) {
    customActions.forEach((action, index) => {
      if (permissions.includes(action.permissionCode || "")) {
        actions.push({
          key: action.label ?? index.toString(),
          label: action.label,
          icon: action.icon,
          onClick: () => {
            action.setOpenModal?.(true);
            action.setData?.(record);
            // if (action.path) navigate(action.path);
          },
        });
      }
    });
  }
  if (!actions.length) return null;

  return (
    <Dropdown menu={{ items: actions }} placement="bottom">
      <Button type="text" icon={<FaEllipsisVertical />} />
    </Dropdown>
  );
};

export default ActionColumn;
