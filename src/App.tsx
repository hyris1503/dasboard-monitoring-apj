import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase' // Sesuaikan path file supabase Anda

function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    rawFiles: 0,
    extractions: 0,
    dataItems: 0,
  })
  
  const [recentProjects, setRecentProjects] = useState<any[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setLoading(true)

        // 1. Ambil jumlah data (count) dari masing-masing tabel
        const { count: projectCount } = await supabase
          .from('projects')
          .select('*', { count: 'exact', head: true })

        const { count: rawFilesCount } = await supabase
          .from('raw_files')
          .select('*', { count: 'exact', head: true })

        const { count: extractionsCount } = await supabase
          .from('extractions')
          .select('*', { count: 'exact', head: true })

        const { count: dataItemsCount } = await supabase
          .from('data_items')
          .select('*', { count: 'exact', head: true })

        // 2. Ambil 3 project terbaru untuk daftar di bawah
        const { data: projectsData, error: projectError } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(3)

        if (projectError) throw projectError

        // 3. Masukkan ke state
        setStats({
          totalProjects: projectCount || 0,
          rawFiles: rawFilesCount || 0,
          extractions: extractionsCount || 0,
          dataItems: dataItemsCount || 0,
        })

        if (projectsData) {
          setRecentProjects(projectsData)
        }
      } catch (error: any) {
        console.error('Gagal mengambil data dashboard:', error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  return (
    <div style={{ padding: '1.5rem', width: '100%', boxSizing: 'border-box' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1f2937' }}>
        Dashboard Monitoring
      </h1>

      {/* Statistik Cards dengan Inline Style Grid agar tersusun rapi berjejer */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ background: '#fff', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: 500, margin: 0 }}>Total Project</p>
          <h3 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1f2937', margin: '0.25rem 0 0 0' }}>
            {loading ? '...' : stats.totalProjects}
          </h3>
        </div>

        <div style={{ background: '#fff', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: 500, margin: 0 }}>Raw Files</p>
          <h3 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1f2937', margin: '0.25rem 0 0 0' }}>
            {loading ? '...' : stats.rawFiles}
          </h3>
        </div>

        <div style={{ background: '#fff', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: 500, margin: 0 }}>Extraction</p>
          <h3 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1f2937', margin: '0.25rem 0 0 0' }}>
            {loading ? '...' : stats.extractions}
          </h3>
        </div>

        <div style={{ background: '#fff', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: 500, margin: 0 }}>Data Items</p>
          <h3 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#1f2937', margin: '0.25rem 0 0 0' }}>
            {loading ? '...' : stats.dataItems}
          </h3>
        </div>
      </div>

      {/* Project Terbaru Section */}
      <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem', color: '#1f2937' }}>Project Terbaru</h2>
        {loading ? (
          <p style={{ color: '#9ca3af' }}>Memuat data...</p>
        ) : recentProjects.length === 0 ? (
          <p style={{ color: '#9ca3af' }}>Belum ada project.</p>
        ) : (
          <div>
            {recentProjects.map((project: any) => (
              <div key={project.id} style={{ padding: '1rem 0', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontWeight: 700, color: '#1f2937', margin: 0 }}>{project.name}</h4>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: '0.25rem 0 0 0' }}>{project.description || 'Tidak ada deskripsi'}</p>
                </div>
                <span style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', fontWeight: 600, background: '#fef3c7', color: '#d97706', borderRadius: '9999px' }}>
                  {project.status || 'draft'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard