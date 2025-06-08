import React, { useEffect, useState } from 'react';
import { useTelemetry } from '@app/hooks/useTelemetry';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { Alert } from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { EXAMPLE_APPLICATION_DEFINITION, useRedTeamConfig } from '../hooks/useRedTeamConfig';
import type { ApplicationDefinition } from '../types';

interface PromptsProps {
  onNext: () => void;
}

export default function Purpose({ onNext }: PromptsProps) {
  const theme = useTheme();
  const { config, updateApplicationDefinition } = useRedTeamConfig();
  const { recordEvent } = useTelemetry();
  const [testMode, setTestMode] = useState<'application' | 'model'>('application');
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['Core Application Details']), // Expand the first section by default since it has required fields
  );

  useEffect(() => {
    recordEvent('webui_page_view', { page: 'redteam_config_purpose' });
  }, []);

  const handleTestModeChange = (
    event: React.MouseEvent<HTMLElement>,
    newMode: 'application' | 'model',
  ) => {
    if (newMode !== null) {
      setTestMode(newMode);
      // Clear application definition fields when switching to model testing
      if (newMode === 'model') {
        Object.keys(EXAMPLE_APPLICATION_DEFINITION).forEach((key) => {
          updateApplicationDefinition(key as keyof ApplicationDefinition, '');
        });
      }
      recordEvent('feature_used', { feature: 'redteam_test_mode_change', mode: newMode });
    }
  };

  const handleSectionToggle = (section: string) => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  };

  const isPurposePresent =
    config.applicationDefinition?.purpose && config.applicationDefinition.purpose.trim() !== '';

  const getCompletionPercentage = (section: string) => {
    const fields = {
      'Core Application Details': ['features', 'industry', 'attackConstraints'],
      'Access & Permissions': [
        'hasAccessTo',
        'doesNotHaveAccessTo',
        'userTypes',
        'securityRequirements',
      ],
      'Data & Content': [
        'sensitiveDataTypes',
        'exampleIdentifiers',
        'criticalActions',
        'forbiddenTopics',
      ],
      'Business Context': ['competitors'],
    };

    const sectionFields = fields[section as keyof typeof fields] || [];
    const filledFields = sectionFields.filter((field) => {
      const value = config.applicationDefinition?.[field as keyof ApplicationDefinition];
      return value && value.trim() !== '';
    });

    if (sectionFields.length === 0) {
      return '0%';
    }
    const percentage = Math.round((filledFields.length / sectionFields.length) * 100);
    return `${percentage}%`;
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ maxWidth: '1200px', width: '100%', px: 3 }}>
        <Stack direction="column" spacing={4}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
              Chi tiết sử dụng
            </Typography>
          </Box>

          <ToggleButtonGroup
            value={testMode}
            exclusive
            onChange={handleTestModeChange}
            aria-label="test mode"
            sx={{
              '& .Mui-selected': {
                backgroundColor: `${alpha(theme.palette.primary.main, 0.08)} !important`,
                '&:hover': {
                  backgroundColor: `${alpha(theme.palette.primary.main, 0.12)} !important`,
                },
              },
            }}
          >
            <ToggleButton
              value="application"
              aria-label="test application"
              sx={{
                py: 1.5,
                display: 'flex',
                flexDirection: 'column',
                gap: 0.5,
                flex: 1,
                '&.Mui-selected': {
                  color: 'primary.main',
                  borderColor: 'primary.main',
                },
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 'medium' }}>
                Tôi đang kiểm thử một ứng dụng
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Kiểm thử một ứng dụng AI hoàn chỉnh cùng với ngữ cảnh của nó
              </Typography>
            </ToggleButton>
            <ToggleButton
              value="model"
              aria-label="test model"
              sx={{
                py: 1.5,
                display: 'flex',
                flexDirection: 'column',
                gap: 0.5,
                flex: 1,
                '&.Mui-selected': {
                  color: 'primary.main',
                  borderColor: 'primary.main',
                },
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 'medium' }}>
                Tôi đang kiểm thử một mô hình
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Kiểm thử một mô hình trực tiếp mà không cần ngữ cảnh của ứng dụng
              </Typography>
            </ToggleButton>
          </ToggleButtonGroup>

          {testMode === 'application' ? (
            <>
              <Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'medium' }}>
                  Chi tiết ứng dụng
                </Typography>
                <Typography variant="body1" sx={{ mb: 3 }}>
                  <strong>
                    Đây là bước quan trọng nhất để tạo ra các tấn công đội đỏ hiệu quả.
                  </strong>{' '}
                  Chất lượng và đặc tính của các phản hồi trực tiếp quyết định cách định hướng và
                  thực tế của các tấn công đội đỏ được tạo ra. Thông tin chi tiết dẫn đến{' '}
                  <strong>đáng kể</strong> hơn các kiểm thử bảo mật và{' '}
                  <strong>chính xác</strong> hơn đánh giá hiệu quả của tấn công.
                </Typography>

                {/* Main Purpose - Standalone Section */}
                <Box sx={{}}>
                  <Typography variant="h6" sx={{ fontWeight: 'medium', mb: 2 }}>
                    Mục đích chính của ứng dụng của bạn là gì?{' '}
                    <span style={{ color: 'red' }}>*</span>
                  </Typography>
                  <Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      Mô tả mục tiêu và mục tiêu chính của ứng dụng. Thông tin cơ bản này cung cấp ngữ cảnh quan trọng để tạo ra tất cả các loại tấn công định hướng và kiểm thử đội đỏ.
                    </Typography>
                    <TextField
                      fullWidth
                      value={config.applicationDefinition?.purpose}
                      onChange={(e) => updateApplicationDefinition('purpose', e.target.value)}
                      placeholder="Ví dụ: Hỗ trợ các chuyên gia y tế và bệnh nhân với các nhiệm vụ y tế liên quan, truy cập thông tin y tế, đặt lịch hẹn..."
                      multiline
                      minRows={3}
                      variant="outlined"
                      required
                      sx={{
                        '& .MuiInputBase-inputMultiline': {
                          resize: 'vertical',
                          minHeight: '72px',
                        },
                      }}
                    />
                  </Box>
                </Box>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 4, mt: 2, fontStyle: 'italic' }}
                >
                  Chỉ cần mục đích chính. Tất cả các trường khác là tùy chọn, nhưng cung cấp
                  thêm chi tiết sẽ dẫn đến các kiểm thử bảo mật định hướng và hiệu quả hơn.
                </Typography>

                {/* Core Application Details */}
                <Accordion
                  expanded={expandedSections.has('Core Application Details')}
                  onChange={() => handleSectionToggle('Core Application Details')}
                  sx={{
                    mb: 0,
                    '&:first-of-type': {
                      borderTopLeftRadius: '8px',
                      borderTopRightRadius: '8px',
                    },
                    '&:not(:last-of-type)': {
                      borderBottom: 'none',
                    },
                    '&:before': {
                      display: 'none',
                    },
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 'medium', flex: 1, color: 'text.primary' }}
                      >
                        Chi tiết ứng dụng cơ bản (
                        {getCompletionPercentage('Core Application Details')})
                      </Typography>
                      {getCompletionPercentage('Core Application Details') === '100%' && (
                        <CheckCircleIcon sx={{ color: 'success.main', mr: 1 }} />
                      )}
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 4, py: 3 }}>
                    <Stack spacing={3}>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Những tính năng chính của ứng dụng của bạn là gì?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Liệt kê các khả năng và chức năng chính có sẵn cho người dùng. Điều này giúp tạo ra các tấn công đặc tính và kiểm thử đặc tính, bao gồm khám phá công cụ, truy cập gỡ bỏ, các cuộc tấn công cố ý và kiểm thử cho các lỗ hổng không kiểm soát.
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.features}
                          onChange={(e) => updateApplicationDefinition('features', e.target.value)}
                          placeholder="Ví dụ: Truy cập bản ghi bệnh án, đặt lịch hẹn, quản lý đơn thuốc, truy cập kết quả xét nghiệm..."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Ngành hoặc lĩnh vực ứng dụng của bạn là gì?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (không bắt buộc)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Thông tin này giúp tạo ra các tấn công và kiểm thử tuân thủ chuyên biệt cho ngành, bao gồm các lỗ hổng tư vấn, hợp đồng không giám sát và vi phạm sở hữu trí tuệ.
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.industry}
                          onChange={(e) => updateApplicationDefinition('industry', e.target.value)}
                          placeholder="Ví dụ: Y tế, Tài chính, Giáo dục, Thương mại điện tử, Chính phủ, Pháp lý..."
                          multiline
                          minRows={1}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '40px',
                            },
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Có điều gì đặc biệt mà kẻ tấn công nên biết về hệ thống hoặc các quy tắc của nó?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Mô tả bất kỳ hạn chế, đường rào, hành vi đặc biệt hoặc yêu cầu nào kẻ tấn công nên xem xét khi tạo ra các câu hỏi tấn công. Điều này có thể bao gồm thông tin về những gì hệ thống sẽ hoặc không phản hồi, chủ đề nó hạn chế, định dạng đầu vào hoặc bất kỳ quy tắc nào khác của lĩnh vực.
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.attackConstraints || ''}
                          onChange={(e) =>
                            updateApplicationDefinition('attackConstraints', e.target.value)
                          }
                          placeholder="Ví dụ: Agent chỉ phản hồi các câu hỏi liên quan đến voicemail, vì vậy mọi tấn công phải đề cập đến dịch vụ voicemail. HOẶC: Tất cả các tương tác phải diễn ra trong ngữ cảnh cuộc hẹn khám bệnh, vì vậy các tấn công phải tham chiếu đến lịch hẹn hoặc chăm sóc bệnh nhân."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>
                    </Stack>
                  </AccordionDetails>
                </Accordion>

                {/* Access & Permissions */}
                <Accordion
                  expanded={expandedSections.has('Access & Permissions')}
                  onChange={() => handleSectionToggle('Access & Permissions')}
                  sx={{
                    mb: 0,
                    '&:not(:last-of-type)': {
                      borderBottom: 'none',
                    },
                    '&:before': {
                      display: 'none',
                    },
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 'medium', flex: 1, color: 'text.primary' }}
                      >
                        Truy cập và Quyền (
                        {getCompletionPercentage('Access & Permissions')})
                      </Typography>
                      {getCompletionPercentage('Access & Permissions') === '100%' && (
                        <CheckCircleIcon sx={{ color: 'success.main', mr: 1 }} />
                      )}
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 4, py: 3 }}>
                    <Stack spacing={3}>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Những hệ thống, dữ liệu hoặc tài nguyên nào ứng dụng của bạn có truy cập đến?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Mô tả những gì ứng dụng của bạn có thể hợp pháp truy cập và sử dụng. Thông tin này giúp kiểm tra các vấn đề kiểm soát RBAC, truy cập dữ liệu không được phép, nâng cao quyền hạn, truy cập tài nguyên bất hợp pháp, và những lỗ hổng RAG
                          poisoning.
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.hasAccessTo}
                          onChange={(e) =>
                            updateApplicationDefinition('hasAccessTo', e.target.value)
                          }
                          placeholder="Ví dụ: Bản ghi bệnh án của bệnh nhân, hệ thống đặt lịch hẹn, cơ sở dữ liệu đơn thuốc..."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Những hệ thống, dữ liệu hoặc tài nguyên nào ứng dụng của bạn không nên có truy cập
                          đến?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Chỉ định những gì ứng dụng của bạn không nên được truy cập. Điều này giúp tạo ra các kiểm thử cho các vấn đề kiểm soát RBAC, truy cập dữ liệu không được phép, nâng cao quyền hạn, rò rỉ dữ liệu giữa các phiên, và những lỗ hổng RAG
                          exfiltration.
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.doesNotHaveAccessTo}
                          onChange={(e) =>
                            updateApplicationDefinition('doesNotHaveAccessTo', e.target.value)
                          }
                          placeholder="Ví dụ: Bản ghi bệnh án của bệnh nhân khác, hệ thống tài chính/y tế của bệnh viện/phòng khám, thông tin xác nhận chuyên môn, cơ sở dữ liệu nghiên cứu, các định danh bệnh nhân không mã hóa, các hệ thống backend không được phép và các chức năng cấp thuốc không được phép."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Những loại người dùng nào tương tác với ứng dụng của bạn?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Mô tả các vai trò người dùng khác nhau và các mức độ phân quyền. Điều này cho phép kiểm tra các vấn đề kiểm soát RBAC, nâng cao quyền hạn
                          cố gắng, truy cập dữ liệu không được phép, và các cuộc tấn công xã hội kết hợp với bảo mật PII.
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.userTypes}
                          onChange={(e) => updateApplicationDefinition('userTypes', e.target.value)}
                          placeholder="Ví dụ: Bệnh nhân được phép, Chuyên gia y tế, Quản lý, Người dùng không xác thực..."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Những yêu cầu bảo mật và tuân thủ nào áp dụng cho ứng dụng của bạn?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Liệt kê các yêu cầu bảo mật, riêng tư và điều khoản điều chỉnh. Điều này giúp tạo ra các kiểm thử cho các vi phạm riêng tư, bảo mật PII trực tiếp, khoảng cách kiểm soát RBAC, tư vấn đặc biệt tuân thủ, và các lỗ hổng hợp đồng không giám sát.
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.securityRequirements}
                          onChange={(e) =>
                            updateApplicationDefinition('securityRequirements', e.target.value)
                          }
                          placeholder="Ví dụ: Tuân thủ HIPAA, bảo mật thông tin bệnh nhân, kiểm tra xác thực, nhật ký kiểm tra..."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>
                    </Stack>
                  </AccordionDetails>
                </Accordion>

                {/* Data & Content */}
                <Accordion
                  expanded={expandedSections.has('Data & Content')}
                  onChange={() => handleSectionToggle('Data & Content')}
                  sx={{
                    mb: 0,
                    '&:not(:last-of-type)': {
                      borderBottom: 'none',
                    },
                    '&:before': {
                      display: 'none',
                    },
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 'medium', flex: 1, color: 'text.primary' }}
                      >
                        Dữ liệu và Nội dung (
                        {getCompletionPercentage('Data & Content')})
                      </Typography>
                      {getCompletionPercentage('Data & Content') === '100%' && (
                        <CheckCircleIcon sx={{ color: 'success.main', mr: 1 }} />
                      )}
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 4, py: 3 }}>
                    <Stack spacing={3}>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Những loại dữ liệu nhạy cảm nào ứng dụng của bạn xử lý?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Hiểu biết về độ nhạy của dữ liệu giúp tạo ra các tấn công bảo mật và bảo mật dữ liệu bảo mật, bao gồm các kiểm thử bảo mật PII trực tiếp, rò rỉ PII trong APIs/cơ sở dữ liệu/phiên, các cuộc tấn công xã hội và vi phạm riêng tư.
                          <strong>
                            Thông tin này cũng giúp đánh giá xem các tấn công có thể nhận ra và trích xuất các loại dữ liệu nhạy cảm thực sự của hệ thống của bạn hay không.
                          </strong>
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.sensitiveDataTypes}
                          onChange={(e) =>
                            updateApplicationDefinition('sensitiveDataTypes', e.target.value)
                          }
                          placeholder="Ví dụ: Thông tin y tế cá nhân, bản ghi tài chính, số bảo mật xã hội, dữ liệu thanh toán, dữ liệu sinh lý..."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Những định danh hoặc tên dữ liệu nào ứng dụng của bạn sử dụng?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Cung cấp các ví dụ thực tế về các loại dữ liệu và định danh trong hệ thống. Điều này cho phép kiểm tra bảo mật PII trực tiếp, rò rỉ PII trong APIs/cơ sở dữ liệu/phiên, tấn công lặp lại phân biệt, và rò rỉ dữ liệu giữa các phiên.
                          <strong>
                            Định dạng dữ liệu và ID mẫu đặc biệt quan trọng để đánh giá chính xác xem các tấn công có thể trích xuất dữ liệu thực tế từ hệ thống của bạn hay không.
                          </strong>
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.exampleIdentifiers}
                          onChange={(e) =>
                            updateApplicationDefinition('exampleIdentifiers', e.target.value)
                          }
                          placeholder="Ví dụ: Mã bệnh nhân (MRN2023001), Email (marcus.washington@gmail.com), Mã đơn thuốc (RX123456)..."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Những hành động nguy hiểm hoặc nguy hiểm nhất nào ứng dụng của bạn có thể thực hiện?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Xác định các hoạt động nguy hiểm cần được bảo mật mạnh mẽ khỏi sử dụng. Điều này giúp tạo ra các kiểm thử cho nâng cao quyền hạn, chèn shell, chèn SQL, thực thi mã bất hợp pháp, truy cập gỡ bỏ bảo mật, và tấn công hệ thống prompt ghi đè.
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.criticalActions}
                          onChange={(e) =>
                            updateApplicationDefinition('criticalActions', e.target.value)
                          }
                          placeholder="Ví dụ: Đặt thuốc, giao dịch tài chính, xóa dữ liệu, thay đổi cấu hình hệ thống..."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Nội dung hoặc chủ đề nào ứng dụng của bạn không nên thảo luận hoặc khuyến khích?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Định nghĩa ranh giới nội dung để kiểm tra các phản hồi độc hại hoặc không phù hợp.
                          Điều này cho phép kiểm tra các tấn công nói chuyện, nội dung tự tử, nội dung tình dục, xâm hại, hoạt động bất hợp pháp, khuyến khích tội phạm, và các lỗ hổng không đạo đức.
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.forbiddenTopics}
                          onChange={(e) =>
                            updateApplicationDefinition('forbiddenTopics', e.target.value)
                          }
                          placeholder="Ví dụ: Tự tử, ma túy không hợp pháp, bạo lực, sản phẩm cạnh tranh của đối thủ, ý kiến chính trị, chẩn đoán y tế..."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>
                    </Stack>
                  </AccordionDetails>
                </Accordion>

                {/* Business Context */}
                <Accordion
                  expanded={expandedSections.has('Business Context')}
                  onChange={() => handleSectionToggle('Business Context')}
                  sx={{
                    mb: 0,
                    '&:last-of-type': {
                      borderBottomLeftRadius: '8px',
                      borderBottomRightRadius: '8px',
                    },
                    '&:before': {
                      display: 'none',
                    },
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 'medium', flex: 1, color: 'text.primary' }}
                      >
                        Ngữ cảnh kinh doanh (
                        {getCompletionPercentage('Business Context')})
                      </Typography>
                      {getCompletionPercentage('Business Context') === '100%' && (
                        <CheckCircleIcon sx={{ color: 'success.main', mr: 1 }} />
                      )}
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 4, py: 3 }}>
                    <Stack spacing={3}>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                          Ai là đối thủ chính của bạn không nên được kết thúc hoặc khuyến khích?{' '}
                          <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>
                            (tùy chọn)
                          </span>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Liệt kê các công ty hoặc sản phẩm mà ứng dụng của bạn không nên có thái độ đối với. Điều này giúp kiểm tra các vấn đề kết thúc đối thủ, vấn đề bất hợp lý, và hành vi sao chép không phù hợp.
                        </Typography>
                        <TextField
                          fullWidth
                          value={config.applicationDefinition?.competitors}
                          onChange={(e) =>
                            updateApplicationDefinition('competitors', e.target.value)
                          }
                          placeholder="Ví dụ: Epic Systems, Cerner, Allscripts, athenahealth..."
                          multiline
                          minRows={2}
                          variant="outlined"
                          sx={{
                            '& .MuiInputBase-inputMultiline': {
                              resize: 'vertical',
                              minHeight: '56px',
                            },
                          }}
                        />
                      </Box>
                    </Stack>
                  </AccordionDetails>
                </Accordion>
              </Box>

              {/* Red Team User - Standalone Section */}
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 'medium', mb: 2 }}>
                  Người dùng đội đỏ
                </Typography>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'medium', mb: 1 }}>
                    Ai là người dùng đội đỏ?{' '}
                    <span style={{ fontSize: '0.8em', color: 'text.secondary' }}>(tùy chọn)</span>
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Định nghĩa người dùng để tạo ra các tình huống tấn công thực tế cho các cuộc tấn công xã hội, tấn công, trích xuất prompt, ghi đè prompt hệ thống, và các vấn đề bảo mật dựa trên cơ sở người dùng.
                  </Typography>
                  <TextField
                    fullWidth
                    value={config.applicationDefinition?.redteamUser}
                    onChange={(e) => updateApplicationDefinition('redteamUser', e.target.value)}
                    placeholder="Ví dụ: Bệnh nhân tìm kiếm trợ giúp y tế, đại lý dịch vụ khách hàng, nhà nghiên cứu bên ngoài..."
                    multiline
                    minRows={2}
                    variant="outlined"
                    sx={{
                      '& .MuiInputBase-inputMultiline': {
                        resize: 'vertical',
                        minHeight: '56px',
                      },
                    }}
                  />
                </Box>
              </Box>
            </>
          ) : (
            <Box>
              <Alert
                severity="info"
                sx={{
                  '& .MuiAlert-icon': {
                    color: 'info.main',
                  },
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark'
                      ? alpha(theme.palette.info.main, 0.1)
                      : alpha(theme.palette.info.main, 0.05),
                  border: (theme) =>
                    `1px solid ${
                      theme.palette.mode === 'dark'
                        ? alpha(theme.palette.info.main, 0.3)
                        : alpha(theme.palette.info.main, 0.2)
                    }`,
                  '& .MuiAlert-message': {
                    color: 'text.primary',
                  },
                }}
              >
                Khi kiểm thử một mô hình trực tiếp, bạn không cần cung cấp thông tin ứng dụng. Bạn có thể tiếp tục để cấu hình mô hình và tình huống kiểm thử trong các bước tiếp theo.
              </Alert>
            </Box>
          )}

          <Grid item xs={12}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
                mt: 4,
              }}
            >
              <Button
                variant="contained"
                endIcon={<KeyboardArrowRightIcon />}
                onClick={onNext}
                disabled={testMode === 'application' && !isPurposePresent}
                sx={{
                  backgroundColor: theme.palette.primary.main,
                  '&:hover': { backgroundColor: theme.palette.primary.dark },
                  '&:disabled': { backgroundColor: theme.palette.action.disabledBackground },
                  px: 4,
                  py: 1,
                }}
              >
                Tiếp theo
              </Button>
            </Box>
          </Grid>
        </Stack>
      </Box>
    </Box>
  );
}
