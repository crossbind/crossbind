#ifndef _ONE_THREAD_H
#define _ONE_THREAD_H

#include <cpl_error.h>
#include <cpl_string.h>
#include <cpl_vsi.h>
#include <gdal.h>
#include <gdal_alg.h>
#include <gdal_utils.h>

#include <numeric>
#include <string>
#include <vector>

// What GDAL hands to threads of its own where there are any. This fixture's build has none, so its one thread does it.
class OneThread {
public:
  // How many of a GeoPackage's 1000 rows a filter keeps.
  static std::string filter() {
    GDALAllRegister();
    std::string csv = "n\n";
    for (int n = 0; n < 1000; ++n) csv += std::to_string(n) + "\n";
    VSIFCloseL(VSIFileFromMemBuffer("/vsimem/rows.csv", reinterpret_cast<GByte *>(csv.data()), csv.size(), FALSE));
    copy("/vsimem/rows.csv", "/vsimem/rows.gpkg", nullptr);
    copy("/vsimem/rows.gpkg", "/vsimem/kept.gpkg", "n % 7 <> 3");
    GDALDatasetH kept = GDALOpenEx("/vsimem/kept.gpkg", GDAL_OF_VECTOR, nullptr, nullptr, nullptr);
    if (!kept) return failure();
    const auto rows = OGR_L_GetFeatureCount(GDALDatasetGetLayer(kept, 0), TRUE);
    GDALClose(kept);
    return std::to_string(rows);
  }

  // How many of a plain's 4096 cells are seen from its middle.
  static std::string viewshed() {
    GDALAllRegister();
    GDALDriverH memory = GDALGetDriverByName("MEM");
    GDALDatasetH plain = GDALCreate(memory, "", side, side, 1, GDT_Byte, nullptr);
    double transform[] = {0, 1, 0, 0, 0, -1};
    GDALSetGeoTransform(plain, transform);
    GDALDatasetH seen = GDALViewshedGenerate(GDALGetRasterBand(plain, 1), "MEM", "", nullptr, side / 2, -side / 2, 2, 0, 1, 0, 0, -1,
                                             0, GVM_Edge, 0, nullptr, nullptr, GVOT_NORMAL, nullptr);
    const std::string cells = seen ? sum(seen) : failure();
    GDALClose(seen);
    GDALClose(plain);
    return cells;
  }

  // The sum of a raster's bytes, read as they are streamed.
  static std::string stream_JSPI(std::string url) {
    GDALAllRegister();
    GDALDatasetH raster = GDALOpen(("/vsicurl_streaming/" + url).c_str(), GA_ReadOnly);
    const std::string bytes = raster ? sum(raster) : failure();
    GDALClose(raster);
    return bytes;
  }

private:
  static constexpr int side = 64;

  static void copy(const char *from, const char *to, const char *where) {
    CPLStringList args;
    if (where) args.AddString("-where").AddString(where);
    GDALVectorTranslateOptions *options = GDALVectorTranslateOptionsNew(args.List(), nullptr);
    GDALDatasetH source = GDALOpenEx(from, GDAL_OF_VECTOR, nullptr, nullptr, nullptr);
    GDALClose(GDALVectorTranslate(to, nullptr, 1, &source, options, nullptr));
    GDALClose(source);
    GDALVectorTranslateOptionsFree(options);
  }

  static std::string sum(GDALDatasetH raster) {
    const int width = GDALGetRasterXSize(raster), height = GDALGetRasterYSize(raster);
    std::vector<unsigned char> bytes(static_cast<size_t>(width) * height);
    const CPLErr result = GDALRasterIO(GDALGetRasterBand(raster, 1), GF_Read, 0, 0, width, height, bytes.data(), width, height, GDT_Byte, 0, 0);
    return result == CE_None ? std::to_string(std::accumulate(bytes.begin(), bytes.end(), 0L)) : failure();
  }

  static std::string failure() { return std::string("error: ") + CPLGetLastErrorMsg(); }
};

#endif
