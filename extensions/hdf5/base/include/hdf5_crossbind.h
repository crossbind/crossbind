/* HDF5's property list classes as functions, added by crossbind: H5P_DATASET_CREATE and the others are macros over
 * variables HDF5 fills when it starts, which JavaScript bindings cannot read. H5LTtext_to_dtype() gives the types. */
#ifndef HDF5_CROSSBIND_H
#define HDF5_CROSSBIND_H

#include <hdf5.h>

static inline hid_t H5P_ROOT_ID(void) { return H5P_ROOT; }
static inline hid_t H5P_OBJECT_CREATE_ID(void) { return H5P_OBJECT_CREATE; }
static inline hid_t H5P_FILE_CREATE_ID(void) { return H5P_FILE_CREATE; }
static inline hid_t H5P_FILE_ACCESS_ID(void) { return H5P_FILE_ACCESS; }
static inline hid_t H5P_DATASET_CREATE_ID(void) { return H5P_DATASET_CREATE; }
static inline hid_t H5P_DATASET_ACCESS_ID(void) { return H5P_DATASET_ACCESS; }
static inline hid_t H5P_DATASET_XFER_ID(void) { return H5P_DATASET_XFER; }
static inline hid_t H5P_FILE_MOUNT_ID(void) { return H5P_FILE_MOUNT; }
static inline hid_t H5P_GROUP_CREATE_ID(void) { return H5P_GROUP_CREATE; }
static inline hid_t H5P_GROUP_ACCESS_ID(void) { return H5P_GROUP_ACCESS; }
static inline hid_t H5P_DATATYPE_CREATE_ID(void) { return H5P_DATATYPE_CREATE; }
static inline hid_t H5P_DATATYPE_ACCESS_ID(void) { return H5P_DATATYPE_ACCESS; }
static inline hid_t H5P_MAP_CREATE_ID(void) { return H5P_MAP_CREATE; }
static inline hid_t H5P_MAP_ACCESS_ID(void) { return H5P_MAP_ACCESS; }
static inline hid_t H5P_STRING_CREATE_ID(void) { return H5P_STRING_CREATE; }
static inline hid_t H5P_ATTRIBUTE_CREATE_ID(void) { return H5P_ATTRIBUTE_CREATE; }
static inline hid_t H5P_ATTRIBUTE_ACCESS_ID(void) { return H5P_ATTRIBUTE_ACCESS; }
static inline hid_t H5P_OBJECT_COPY_ID(void) { return H5P_OBJECT_COPY; }
static inline hid_t H5P_LINK_CREATE_ID(void) { return H5P_LINK_CREATE; }
static inline hid_t H5P_LINK_ACCESS_ID(void) { return H5P_LINK_ACCESS; }
static inline hid_t H5P_VOL_INITIALIZE_ID(void) { return H5P_VOL_INITIALIZE; }
static inline hid_t H5P_REFERENCE_ACCESS_ID(void) { return H5P_REFERENCE_ACCESS; }

#endif
