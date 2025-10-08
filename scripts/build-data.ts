import { convertCsvToJson } from '../src/lib/csvToJson';

async function main() {
  try {
    await convertCsvToJson();
    console.log('Build script completed successfully');
  } catch (error) {
    console.error('Build script failed:', error);
    process.exit(1);
  }
}

main();