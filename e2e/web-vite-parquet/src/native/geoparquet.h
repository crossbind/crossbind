#pragma once

#include <stdexcept>
#include <string>
#include <cpl_error.h>
#include <cpl_string.h>
#include <gdal_priv.h>
#include <gdal_utils.h>
#include <ogrsf_frmts.h>

class GeoParquet {
public:
    // The coordinate system, then each country with its population and the area of its shape.
    static std::string read(const std::string& path) {
        GDALDatasetUniquePtr dataset = open(path);
        OGRLayer* layer = dataset->GetLayer(0);
        std::string text = layer->GetSpatialRef() ? layer->GetSpatialRef()->GetAuthorityCode(nullptr) : "none";
        for (const auto& feature : *layer) {
            OGRGeometry* shape = feature->GetGeometryRef();
            text += CPLSPrintf("; %s %.0f %.3f", feature->GetFieldAsString("name"), feature->GetFieldAsDouble("pop_est"),
                               shape ? OGR_G_Area(OGRGeometry::ToHandle(shape)) : -1);
        }
        return text;
    }

    static std::string copy(const std::string& from, const std::string& to, const std::string& codec) {
        GDALDatasetUniquePtr dataset = open(from);
        CPLStringList words;
        for (const std::string& word : {std::string("-f"), std::string("Parquet"), std::string("-lco"), "COMPRESSION=" + codec}) words.AddString(word.c_str());
        GDALVectorTranslateOptions* options = GDALVectorTranslateOptionsNew(words.List(), nullptr);
        GDALDatasetH source = GDALDataset::ToHandle(dataset.get());
        GDALDatasetUniquePtr written(GDALDataset::FromHandle(GDALVectorTranslate(to.c_str(), nullptr, 1, &source, options, nullptr)));
        GDALVectorTranslateOptionsFree(options);
        if (!written) throw std::runtime_error(CPLGetLastErrorMsg());
        written.reset();
        return read(to);
    }

private:
    static GDALDatasetUniquePtr open(const std::string& path) {
        GDALAllRegister();
        CPLErrorReset();
        GDALDatasetUniquePtr dataset(GDALDataset::Open(path.c_str(), GDAL_OF_VECTOR | GDAL_OF_VERBOSE_ERROR));
        if (!dataset) throw std::runtime_error(CPLGetLastErrorMsg());
        return dataset;
    }
};
