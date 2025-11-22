import React from "react";
import { Typography } from "@mui/material";
import { useScrollToTop } from "../hooks/useScrollToTop";

export default function NotFoundPage() {
  useScrollToTop();
  return <Typography variant="h5">404 — Không tìm thấy trang</Typography>;
}
