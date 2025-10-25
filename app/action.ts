'use server';

export async function uploadFileAction(formData: FormData) {
  const file = formData.get('file');
  console.log('My file is: ', {file});
}
