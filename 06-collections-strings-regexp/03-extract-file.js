function solve(filePath) {
  const lastSlashIndex = Math.max(
    filePath.lastIndexOf("\\"),
    filePath.lastIndexOf("/")
  );
  const lastDotIndex = filePath.lastIndexOf(".");

  const fileName = filePath.slice(lastSlashIndex + 1, lastDotIndex);
  const extension = filePath.slice(lastDotIndex + 1);

  console.log(`File name: ${fileName}`);
  console.log(`File extension: ${extension}`);
}

// Примерни извиквания:
solve("C:\\Internal\\training-internal\\Template.pptx");
solve("C:\\Projects\\Data-Structures\\LinkedList.cs");
solve("C:\\Docs\\archive.tar.gz");
