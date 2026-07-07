import bcrypt from 'bcryptjs';

const hashPassword = async (password: string): Promise<string> => {
  const hash = await bcrypt.hash(password, 10);
  return hash;
};

const isPasswordMatched = async (
  password: string,
  hash: string,
): Promise<boolean> => {
  const isMatched = await bcrypt.compare(password, hash);
  return isMatched;
};

export { hashPassword, isPasswordMatched };
