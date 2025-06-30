/* eslint-disable no-console */
import fs from 'fs';

export const deleteLocalFile = (filePath: string) => {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error('Failed to delete local file:', err);
    } else {
      console.log('Local file deleted:', filePath);
    }
  });
};
