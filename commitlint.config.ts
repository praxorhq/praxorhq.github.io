import type { UserConfig } from '@commitlint/types'

// Conventional Commits: `feat: добавлен каталог`, `fix(form): …`. Описание — по-русски, со строчной буквы.
export default {
  extends: ['@commitlint/config-conventional'],
} satisfies UserConfig
