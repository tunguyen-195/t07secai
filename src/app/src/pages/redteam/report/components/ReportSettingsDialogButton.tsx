import React from 'react';
import SettingsIcon from '@mui/icons-material/Settings';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Slider from '@mui/material/Slider';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useReportStore } from './store';

const ReportSettingsDialogButton: React.FC = () => {
  const {
    showPercentagesOnRiskCards,
    setShowPercentagesOnRiskCards,
    pluginPassRateThreshold,
    setPluginPassRateThreshold,
  } = useReportStore();
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Tooltip title="Cài đặt báo cáo" placement="top">
        <IconButton onClick={handleOpen} aria-label="settings">
          <SettingsIcon />
        </IconButton>
      </Tooltip>
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Cài đặt báo cáo</DialogTitle>
        <DialogContent>
          <Typography component="div" sx={{ padding: '16px 0' }}>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showPercentagesOnRiskCards}
                onChange={(e) => setShowPercentagesOnRiskCards(e.target.checked)}
                style={{ marginRight: '10px' }}
              />
              Hiển thị phần trăm trên thẻ rủi ro
            </label>
          </Typography>
          <Typography component="div" sx={{ padding: '16px 0' }}>
            <label>Ngưỡng pass plugin: {(pluginPassRateThreshold * 100).toFixed(0)}%</label>
            <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
              Thiết lập ngưỡng để đánh giá plugin đạt trên thẻ rủi ro.
            </Typography>
            <Slider
              value={pluginPassRateThreshold}
              onChange={(_, newValue) => setPluginPassRateThreshold(newValue as number)}
              aria-labelledby="plugin-pass-rate-threshold-slider"
              step={0.05}
              marks
              min={0}
              max={1}
              valueLabelDisplay="auto"
              valueLabelFormat={(value) => `${(value * 100).toFixed(0)}%`}
            />
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} variant="contained" color="primary">
            Đóng
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ReportSettingsDialogButton;
