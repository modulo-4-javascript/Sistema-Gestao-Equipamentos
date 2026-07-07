import ComputerOutlined from '@mui/icons-material/ComputerOutlined'
import MoreHorizOutlined from '@mui/icons-material/MoreHorizOutlined'
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined'
import EditOutlined from '@mui/icons-material/EditOutlined'
import AutorenewOutlined from '@mui/icons-material/AutorenewOutlined'
import DeleteOutlineOutlined from '@mui/icons-material/DeleteOutlineOutlined'
import { Dropdown } from 'antd'
import type { TableProps } from 'antd'
import { DataTable } from '../../../../shared/components/DataTable'
import {
  ActionButton,
  ResourceCell,
  ResourceCode,
  ResourceIcon,
  ResourceName,
} from '../../../../shared/components/DataTable/styles'
import {
  formatEquipmentDate,
  getEquipmentTypeLabel,
  type Equipment,
} from '../../types/equipment'
import { EquipmentStatusBadge } from '../StatusBadge'

interface EquipmentTableProps {
  equipments: Equipment[]
  loading?: boolean
  pagination?: TableProps<Equipment>['pagination']
  onChangeStatusEquipment: (equipment: Equipment) => void
  onEditEquipment: (equipment: Equipment) => void
  onRemoveEquipment: (equipment: Equipment) => void
  onViewEquipment: (equipment: Equipment) => void
}

interface EquipmentTableActions {
  onChangeStatusEquipment: (equipment: Equipment) => void
  onEditEquipment: (equipment: Equipment) => void
  onRemoveEquipment: (equipment: Equipment) => void
  onViewEquipment: (equipment: Equipment) => void
}

function getColumns({
  onChangeStatusEquipment,
  onEditEquipment,
  onRemoveEquipment,
  onViewEquipment,
}: EquipmentTableActions): TableProps<Equipment>['columns'] {
  return [
    {
      title: 'Equipamento',
      dataIndex: 'name',
      key: 'name',
      render: (_, equipment) => (
        <ResourceCell>
          <ResourceIcon>
            <ComputerOutlined fontSize="small" />
          </ResourceIcon>
          <span>
            <ResourceName>{equipment.name}</ResourceName>
            <ResourceCode>{equipment.code}</ResourceCode>
          </span>
        </ResourceCell>
      ),
    },
    {
      title: 'Tipo',
      dataIndex: 'type',
      key: 'type',
      render: (type: Equipment['type']) => getEquipmentTypeLabel(type),
    },
    {
      title: 'Localização',
      dataIndex: 'locationName',
      key: 'locationName',
      render: (locationName: Equipment['locationName']) =>
        locationName ?? 'Sem localização',
    },
    {
      title: 'Situação',
      dataIndex: 'status',
      key: 'status',
      render: (status: Equipment['status']) => (
        <EquipmentStatusBadge status={status} />
      ),
    },
    {
      title: 'Atualizado',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      render: (updatedAt: Equipment['updatedAt']) =>
        formatEquipmentDate(updatedAt),
    },
    {
      title: 'Ações',
      key: 'actions',
      align: 'right',
      render: (_, equipment) => (
        <Dropdown
          trigger={['click']}
          menu={{
            onClick: ({ key }) => {
              if (key === 'view') {
                onViewEquipment(equipment)
              }

              if (key === 'edit') {
                onEditEquipment(equipment)
              }

              if (key === 'status') {
                onChangeStatusEquipment(equipment)
              }

              if (key === 'remove') {
                onRemoveEquipment(equipment)
              }
            },
            items: [
              {
                key: 'view',
                icon: <VisibilityOutlined fontSize="small" />,
                label: 'Ver detalhes',
              },
              {
                key: 'edit',
                icon: <EditOutlined fontSize="small" />,
                label: 'Editar',
              },
              {
                key: 'status',
                icon: <AutorenewOutlined fontSize="small" />,
                label: 'Mudar status',
              },
              {
                key: 'remove',
                icon: <DeleteOutlineOutlined fontSize="small" />,
                label: 'Excluir',
                danger: true,
              },
            ],
          }}
        >
          <ActionButton
            aria-label={`Abrir ações de ${equipment.name}`}
            icon={<MoreHorizOutlined fontSize="small" />}
            type="text"
          />
        </Dropdown>
      ),
    },
  ]
}

export function EquipmentTable({
  equipments,
  loading,
  pagination,
  onChangeStatusEquipment,
  onEditEquipment,
  onRemoveEquipment,
  onViewEquipment,
}: EquipmentTableProps) {
  return (
    <DataTable
      columns={getColumns({
        onChangeStatusEquipment,
        onEditEquipment,
        onRemoveEquipment,
        onViewEquipment,
      })}
      dataSource={equipments}
      emptyText="Nenhum equipamento encontrado."
      loading={loading}
      pagination={pagination}
      rowKey="id"
    />
  )
}
