'use client';

import React from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription
} from "@/components/ui/alert-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

export default function LoadingDialog({ loading }) {
  return (
    <AlertDialog open={loading}>
      <AlertDialogContent>
        <AlertDialogHeader className="flex flex-col items-center py-10">

          <AlertDialogTitle>
            <VisuallyHidden>Loading your course</VisuallyHidden>
          </AlertDialogTitle>
          <div className="flex flex-col items-center py-10">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-muted-foreground text-center mt-4">
              Please wait... AI is working on your course
            </p>
          </div>
          <AlertDialogDescription className="text-sm text-muted-foreground text-center mt-2">
            This dialog appears while your course is being generated.
          </AlertDialogDescription>

        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>
  );
}