import React from 'react';
import BugReportIcon from '@mui/icons-material/BugReport';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ForumIcon from '@mui/icons-material/Forum';
import GitHubIcon from '@mui/icons-material/GitHub';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import WorkIcon from '@mui/icons-material/Work';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const links = [
  {
    icon: <MenuBookIcon fontSize="small" />,
    text: 'Tài liệu hướng dẫn',
    href: 'https://t07secai.vn/docs/intro',
  },
  {
    icon: <GitHubIcon fontSize="small" />,
    text: 'Liên hệ hỗ trợ',
    href: 'mailto:lienhe@t07secai.vn',
  },
];

export default function InfoModal<T extends { open: boolean; onClose: () => void }>({
  open,
  onClose,
}: T) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      aria-labelledby="about-promptfoo-dialog-title"
    >
      <DialogTitle id="about-promptfoo-dialog-title">
        <Stack>
          <Typography variant="h6">Về T07SecAI</Typography>
          <Link
            href="https://t07secai.vn/releases"
            underline="none"
            sx={{ color: 'inherit' }}
            target="_blank"
          >
            <Typography variant="subtitle2">
              Phiên bản {import.meta.env.VITE_PROMPTFOO_VERSION}
            </Typography>
          </Link>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" gutterBottom>
          T07SecAI là nền tảng kiểm thử an toàn AI tự động, giúp đánh giá và phát hiện lỗ hổng trong các mô hình ngôn ngữ lớn (LLM) một cách toàn diện, nhanh chóng và chính xác.
        </Typography>
        <Stack spacing={2} mt={2}>
          {links.map((item, index) => (
            <Stack
              key={index}
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{
                flexWrap: 'wrap',
                '& .MuiSvgIcon-root': {
                  color: 'text.primary',
                },
              }}
            >
              {item.icon}
              <Link
                underline="none"
                target="_blank"
                href={item.href}
                sx={{
                  color: 'inherit',
                }}
              >
                <Typography variant="body2">{item.text}</Typography>
              </Link>
            </Stack>
          ))}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Đóng</Button>
      </DialogActions>
    </Dialog>
  );
}
