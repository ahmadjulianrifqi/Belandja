"use client";

import { useState } from "react";

export default function useEditProfile() {
  const [editMode, setEditMode] = useState(false);

  return {
    editMode,
    enableEdit: () => setEditMode(true),
    disableEdit: () => setEditMode(false),
  };
}
