import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/login',
            name: 'login',
            component: () => import('../views/login/index.vue')
        },
        {
            path: '/',
            component: () => import('../layout/MainLayout.vue'),
            redirect: '/dashboard',
            children: [
                {
                    path: 'dashboard',
                    name: 'Dashboard',
                    component: () => import('../views/dashboard/index.vue')
                },
                {
                    path: 'product',
                    name: 'ProductList',
                    component: () => import('../views/product/ProductList.vue')
                },
                {
                    path: 'rule',
                    name: 'RuleList',
                    component: () => import('../views/rule/RuleList.vue')
                },
                {
                    path: 'rule/add',
                    name: 'RuleAdd',
                    component: () => import('../views/rule/RuleAdd.vue')
                },
                {
                    path: 'product/add-agri',
                    name: 'ProductAddAgri',
                    component: () => import('../views/product/ProductAddAgri.vue')
                },
                {
                    path: 'product/add-filing-self',
                    name: 'ProductAddFilingSelf',
                    component: () => import('../views/product/ProductAddFilingSelf.vue')
                },
                {
                    path: 'product/add-success',
                    name: 'AddSuccess',
                    component: () => import('../views/product/AddSuccess.vue')
                },
                {
                    path: 'product/requirement-details',
                    name: 'RequirementDetails',
                    component: () => import('../views/product/RequirementDetails.vue')
                },
                {
                    path: 'product/upload-requirement',
                    name: 'UploadRequirement',
                    component: () => import('../views/product/UploadRequirement.vue')
                },
                {
                    path: 'product/operations/:id?',
                    name: 'ProductOperations',
                    component: () => import('../views/product/ProductOperations.vue')
                },
                {
                    path: 'product/submit-oa-review',
                    name: 'SubmitOAReview',
                    component: () => import('../views/product/SubmitOAReview.vue')
                },
                {
                    path: 'product/submit-oa-success',
                    name: 'SubmitOASuccess',
                    component: () => import('../views/product/SubmitOASuccess.vue')
                },
                // Import Flow
                {
                    path: 'import/batch',
                    name: 'BatchImport',
                    component: () => import('../views/import/BatchImport.vue')
                },
                {
                    path: 'import/execute',
                    name: 'ExecuteImport',
                    component: () => import('../views/import/ExecuteImport.vue')
                },
                {
                    path: 'import/complete',
                    name: 'ImportComplete',
                    component: () => import('../views/import/ImportComplete.vue')
                },
                // Audit Flow
                {
                    path: 'audit/results',
                    name: 'AuditResults',
                    component: () => import('../views/audit/AuditResults.vue')
                },
                {
                    path: 'audit/process',
                    name: 'AuditProcess',
                    component: () => import('../views/audit/AuditProcess.vue')
                },
                {
                    path: 'audit/document',
                    name: 'DocumentView',
                    component: () => import('../views/audit/DocumentView.vue')
                }
            ]
        }
    ]
})

export default router
