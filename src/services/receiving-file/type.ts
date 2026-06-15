export interface ReceivingFile {
  uuid?: string;
  source_id?: string;
  source_model?: string;
  file_url?: string;
  file_name?: string;
  file_type?: string;
  file_extension?: string;
  file_size?: string;
  remarks?: string;
  is_signature?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ReceivingFileForm {
  file?: string | File;
  remarks?: string;
}
